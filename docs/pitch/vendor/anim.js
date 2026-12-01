/**
 * anim.js - o motor de animacao das paginas 3D do pitch.
 *
 * Substitui GSAP + ScrollTrigger. As duas paginas 3D do catalogo (a composicao
 * e a landing) eram as unicas que dependiam de CDN: sem rede, o pitch e um ecra
 * preto. Este motor faz o que as paginas usavam - timeline ligada ao scroll,
 * revelacao com stagger e tween temporal - sem dependencia e sem rede.
 *
 * A API e deliberadamente pequena: anim.timeline, anim.to, anim.set,
 * anim.toArray. As opcoes scrollTrigger (trigger, start, end, scrub) e ease
 * sao as que o GSAP usava, para a diferenca no resto do codigo ser minima.
 *
 * Escreveram-se aqui os numeros que o GSAP resolvia: as posicoes numa timeline
 * sao tempos, o scrub e um atraso de perseguicao e o stagger atrasa cada alvo.
 */
(function (global) {
  'use strict';

  /* ------------------------------------------------------------ utilidades */
  function clamp(v, min, max) { return v < min ? min : (v > max ? max : v); }

  function toArray(t) {
    if (!t) return [];
    if (typeof t === 'string') return Array.prototype.slice.call(document.querySelectorAll(t));
    if (Array.isArray(t)) return t;
    if (typeof t.length === 'number' && !(t instanceof Element)) return Array.prototype.slice.call(t);
    return [t];
  }

  const pow = (n) => ({
    in: (t) => Math.pow(t, n),
    out: (t) => 1 - Math.pow(1 - t, n),
    inOut: (t) => (t < 0.5 ? Math.pow(2, n - 1) * Math.pow(t, n) : 1 - Math.pow(-2 * t + 2, n) / 2)
  });

  const EASES = {
    none: (t) => t,
    linear: (t) => t,
    'power1.in': pow(2).in, 'power1.out': pow(2).out, 'power1.inOut': pow(2).inOut,
    'power2.in': pow(3).in, 'power2.out': pow(3).out, 'power2.inOut': pow(3).inOut,
    'power3.in': pow(4).in, 'power3.out': pow(4).out, 'power3.inOut': pow(4).inOut
  };

  function easeOf(name) { return EASES[name] || EASES.none; }

  /* --------------------------------------------------------- propriedades */
  const RESERVED = new Set([
    'duration', 'ease', 'stagger', 'scrollTrigger', 'delay', 'onComplete', 'immediateRender'
  ]);

  function readProp(target, key) {
    if (target instanceof Element) {
      if (key === 'opacity') {
        const v = parseFloat(global.getComputedStyle(target).opacity);
        return isNaN(v) ? 1 : v;
      }
      if (key === 'x' || key === 'y') {
        const m = /translate\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px\s*\)/.exec(target.style.transform || '');
        if (!m) return 0;
        return key === 'x' ? parseFloat(m[1]) : parseFloat(m[2]);
      }
      const n = parseFloat(target.style[key]);
      return isNaN(n) ? 0 : n;
    }
    const n = Number(target[key]);
    return isNaN(n) ? 0 : n;
  }

  function writeProp(target, key, value) {
    if (target instanceof Element) {
      if (key === 'opacity') { target.style.opacity = String(value); return; }
      if (key === 'x' || key === 'y') {
        const x = key === 'x' ? value : readProp(target, 'x');
        const y = key === 'y' ? value : readProp(target, 'y');
        target.style.transform = 'translate(' + x + 'px,' + y + 'px)';
        return;
      }
      target.style[key] = String(value);
      return;
    }
    target[key] = value;
  }

  /* --------------------------------------------------------------- tween */
  class Tween {
    constructor(targets, vars) {
      this.targets = toArray(targets);
      this.vars = vars || {};
      this.duration = this.vars.duration === undefined ? 0.5 : this.vars.duration;
      this.ease = easeOf(this.vars.ease);
      this.stagger = this.vars.stagger || 0;
      this.keys = Object.keys(this.vars).filter((k) => !RESERVED.has(k));
      this.starts = null;
    }

    capture() {
      if (this.starts) return;
      this.starts = this.targets.map((t) => {
        const o = {};
        for (const k of this.keys) o[k] = readProp(t, k);
        return o;
      });
    }

    applyOne(i, p) {
      const s = this.starts[i];
      const e = this.ease(p);
      for (const k of this.keys) {
        const to = Number(this.vars[k]);
        writeProp(this.targets[i], k, s[k] + (to - s[k]) * e);
      }
    }

    applyUniform(p) {
      this.capture();
      for (let i = 0; i < this.targets.length; i++) this.applyOne(i, p);
    }

    applyStaggered(progress) {
      this.capture();
      const n = this.targets.length;
      const total = this.duration + this.stagger * Math.max(0, n - 1);
      for (let i = 0; i < n; i++) {
        const p = this.duration > 0 ? clamp((progress * total - i * this.stagger) / this.duration, 0, 1) : 1;
        this.applyOne(i, p);
      }
    }
  }

  /* ------------------------------------------------------ scroll trigger */
  function edgeY(edge, top, height) {
    if (edge === 'bottom') return top + height;
    if (edge === 'center') return top + height / 2;
    return top;
  }

  function viewportY(token, vh) {
    if (token === 'bottom') return vh;
    if (token === 'center') return vh / 2;
    if (token === 'top') return 0;
    const m = /^([\d.]+)%$/.exec(token || '');
    return m ? (parseFloat(m[1]) / 100) * vh : 0;
  }

  class ScrollTrigger {
    constructor(opts) {
      this.opts = opts || {};
      this.trigger = typeof this.opts.trigger === 'string'
        ? document.querySelector(this.opts.trigger)
        : this.opts.trigger;
      this.scrub = typeof this.opts.scrub === 'number' ? this.opts.scrub : 0;
      this.progress = 0;
      this.smooth = 0;
      this.onUpdate = this.opts.onUpdate || null;
      this.measure();
    }

    measure() {
      if (!this.trigger) return;
      const rect = this.trigger.getBoundingClientRect();
      const top = rect.top + global.scrollY;
      const vh = global.innerHeight;
      const s = (this.opts.start || 'top bottom').split(/\s+/);
      const e = (this.opts.end || 'bottom top').split(/\s+/);
      this.startY = edgeY(s[0], top, rect.height) - viewportY(s[1], vh);
      this.endY = edgeY(e[0], top, rect.height) - viewportY(e[1], vh);
      if (this.endY === this.startY) this.endY = this.startY + 1;
    }

    update(dt) {
      if (!this.trigger) return;
      const raw = clamp((global.scrollY - this.startY) / (this.endY - this.startY), 0, 1);
      this.progress = raw;
      if (this.scrub > 0) {
        const k = 1 - Math.exp(-dt / this.scrub);
        this.smooth += (raw - this.smooth) * k;
      } else {
        this.smooth = raw;
      }
      if (this.onUpdate) this.onUpdate(this);
    }
  }

  /* ------------------------------------------------------------- registro */
  /* REGISTRY: o que se actualiza a cada frame. TRIGGERS: o que se remede no
   * resize. Sao listas separadas para o resize nao disparar duas vezes o
   * mesmo trigger (o scrub volveria a_zero e a cena saltava). */
  const REGISTRY = [];
  const TRIGGERS = [];

  /* ------------------------------------------------------------ timeline */
  class Timeline {
    constructor(opts) {
      this.opts = opts || {};
      this.trigger = this.opts.scrollTrigger ? new ScrollTrigger(this.opts.scrollTrigger) : null;
      if (this.trigger) TRIGGERS.push(this.trigger);
      this.items = [];
      this.duration = 0;
      REGISTRY.push(this);
    }

    to(target, vars, position) {
      const tween = new Tween(target, vars);
      let pos;
      if (position === undefined || position === null) {
        pos = this.duration;
      } else if (typeof position === 'number') {
        pos = position;
      } else if (typeof position === 'string') {
        const m = /^([+-])=([\d.]+)$/.exec(position.trim());
        pos = m ? this.duration + (m[1] === '-' ? -parseFloat(m[2]) : parseFloat(m[2])) : this.duration;
      } else {
        pos = this.duration;
      }
      this.items.push({ pos, dur: tween.duration, tween });
      this.duration = Math.max(this.duration, pos + tween.duration);
      return this;
    }

    update(dt) {
      if (!this.trigger) return;
      this.trigger.update(dt);
      const target = this.trigger.smooth * this.duration;
      for (const it of this.items) {
        if (!it.tween.starts) {
          if (target < it.pos) continue;
          it.tween.capture();
        }
        const p = it.dur > 0 ? clamp((target - it.pos) / it.dur, 0, 1) : 1;
        it.tween.applyUniform(p);
      }
    }
  }

  /* --------------------------------------------------------------- tweens */
  class ScrollTween {
    constructor(targets, vars) {
      this.tween = new Tween(targets, vars);
      this.trigger = new ScrollTrigger(vars.scrollTrigger);
      TRIGGERS.push(this.trigger);
      REGISTRY.push(this);
    }
    update(dt) {
      this.trigger.update(dt);
      this.tween.applyStaggered(this.trigger.smooth);
    }
  }

  class TimeTween {
    constructor(targets, vars) {
      this.tween = new Tween(targets, vars);
      this.time = 0;
      this.done = false;
      REGISTRY.push(this);
    }
    update(dt) {
      if (this.done) return;
      this.time += dt;
      const p = this.tween.duration > 0 ? clamp(this.time / this.tween.duration, 0, 1) : 1;
      this.tween.applyUniform(p);
      if (p >= 1) this.done = true;
    }
  }

  /* ----------------------------------------------------------------- loop */
  let last = 0;

  function tick(now) {
    const dt = Math.min(0.1, last ? (now - last) / 1000 : 0.016);
    last = now;
    for (const item of REGISTRY) {
      if (typeof item.update === 'function') item.update(dt);
    }
    global.requestAnimationFrame(tick);
  }
  global.requestAnimationFrame(tick);

  global.addEventListener('resize', () => {
    for (const t of TRIGGERS) t.measure();
  });

  /* ----------------------------------------------------------------- API */
  const anim = {
    toArray,
    timeline(opts) { return new Timeline(opts); },
    set(targets, vars) {
      const tween = new Tween(targets, vars);
      tween.capture();
      tween.applyUniform(1);
    },
    to(targets, vars) {
      if (vars && vars.scrollTrigger) return new ScrollTween(targets, vars);
      return new TimeTween(targets, vars);
    }
  };

  global.anim = anim;
})(window);
