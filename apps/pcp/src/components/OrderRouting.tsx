import { ChevronDown } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { RoutingReference, RoutingRevision } from '../routing'

const formatNumber = new Intl.NumberFormat('pt-BR')

export function OrderRouting({ reference, revision }: {
  reference: RoutingReference
  revision: RoutingRevision | undefined
}) {
  const totalHours = revision?.steps.reduce((total, step) => total + step.referenceHours, 0) ?? 0

  return (
    <details className="group rounded-lg border sm:col-span-3">
      <summary className="flex min-h-11 cursor-pointer flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring group-open:rounded-b-none group-open:border-b [&::-webkit-details-marker]:hidden">
        Ver roteiro
        <span className="ml-auto flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="bg-card font-normal text-muted-foreground">
            {reference.modelCode} · Rev. {reference.revisionId}
          </Badge>
          <ChevronDown className="size-4 text-muted-foreground group-open:rotate-180" aria-hidden="true" />
        </span>
      </summary>

      {revision ? (
        <div className="space-y-4 p-3 sm:p-4">
          <p className="text-sm text-muted-foreground">
            Tempo de referência{' '}
            <strong className="font-semibold text-foreground">{formatNumber.format(totalHours)} h-homem</strong>
          </p>
          <div className="space-y-1 text-xs leading-relaxed text-muted-foreground">
            {revision.referenceDocument && <p>Referência: {revision.referenceDocument}.</p>}
            <p>Quantidades, tempos e revisões simulados. Áreas propostas para o piloto.</p>
          </div>

          <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div>
              <h4 className="text-sm font-semibold">Insumos por etapa</h4>
              <p className="mt-0.5 mb-2 text-xs text-muted-foreground">Disponíveis antes da etapa indicada.</p>
              <div className="divide-y rounded-md border bg-muted/40 px-2.5">
                {revision.steps.filter((step) => step.materials.length > 0).map((step) => (
                  <div key={step.code} className="space-y-1 py-2">
                    <h5 className="text-xs font-medium text-muted-foreground">{step.name}</h5>
                    <ul className="space-y-1 text-sm">
                      {step.materials.map((material) => (
                        <li key={material.code} className="flex justify-between gap-2">
                          <span>{material.name}</span>
                          <span className="shrink-0 font-medium tabular-nums">
                            {formatNumber.format(material.quantity)} {material.unit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-2 text-sm font-semibold">Sequência e passagem entre áreas</h4>
              <ol aria-label="Etapas do roteiro" className="list-decimal space-y-3 pl-5 text-sm marker:font-medium marker:text-muted-foreground">
                {revision.steps.map((step) => (
                  <li key={step.code}>
                    <div className="flex flex-wrap justify-between gap-x-2 font-medium">
                      <span>{step.name}</span>
                      <span className="whitespace-nowrap tabular-nums">{formatNumber.format(step.referenceHours)} h</span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-muted-foreground">{step.responsibleArea}</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-muted-foreground">
                      {step.checklist.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      <span className="font-medium text-foreground">Entrega</span> {step.handoff}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      ) : (
        <p className="p-3 text-sm text-muted-foreground">A revisão vinculada a esta ordem está indisponível.</p>
      )}
    </details>
  )
}
