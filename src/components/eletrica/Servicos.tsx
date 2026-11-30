'use client'
import { useMemo, useState } from 'react'
import { CATEGORIAS, type CategoriaServico, type ServicoEletrica } from '@/data/eletrica'
import { Icon, WhatsappIcon } from '@/components/site/Icon'
import { wa } from '@/lib/links'

type FiltroId = 'todos' | CategoriaServico

const FILTROS: readonly { id: FiltroId; label: string }[] = [{ id: 'todos', label: 'Todos' }, ...CATEGORIAS]
const ROTULO = Object.fromEntries(CATEGORIAS.map(c => [c.id, c.label])) as Record<CategoriaServico, string>

/** Catálogo de serviços com filtro por categoria. Sem preços: cada serviço leva ao orçamento no WhatsApp. */
export function Servicos({ servicos, whatsapp }: { servicos: readonly ServicoEletrica[]; whatsapp: string }) {
  const [filtro, setFiltro] = useState<FiltroId>('todos')
  const [trocou, setTrocou] = useState(false)

  const contagem = useMemo(() => {
    const n: Record<string, number> = { todos: servicos.length }
    for (const s of servicos) n[s.categoria] = (n[s.categoria] ?? 0) + 1
    return n
  }, [servicos])

  const visiveis = filtro === 'todos' ? servicos : servicos.filter(s => s.categoria === filtro)

  return (
    <>
      <div className="filtros" role="group" aria-label="Filtrar serviços por categoria">
        {FILTROS.filter(f => (contagem[f.id] ?? 0) > 0).map(f => (
          <button
            key={f.id}
            type="button"
            className="filtro"
            aria-pressed={filtro === f.id}
            onClick={() => {
              setFiltro(f.id)
              setTrocou(true)
            }}
          >
            {f.label}
            <small>{contagem[f.id]}</small>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {visiveis.length} {visiveis.length === 1 ? 'serviço' : 'serviços'} na lista
      </p>

      <div className="cursos" key={filtro} data-anim={trocou || undefined}>
        {visiveis.map((s, i) => (
          <details className="curso" key={s.titulo} style={{ '--i': Math.min(i, 8) } as React.CSSProperties}>
            <summary>
              <span>
                <span className="curso__cat">{ROTULO[s.categoria]}</span>
                <h3 className="curso__titulo">{s.titulo}</h3>
              </span>
              <span className="curso__meta">
                <span className="curso__carga">{s.requisitos[0] ?? 'Não aplicável'}</span>
                <span className="curso__chev" aria-hidden="true">
                  <Icon name="chevron-down" />
                </span>
              </span>
            </summary>

            <div className="curso__painel">
              <div className="servico__bloco">
                <p className="servico__rotulo">Requisito legal</p>
                <div className="tags">
                  {s.requisitos.length > 0 ? s.requisitos.map(r => <span key={r}>{r}</span>) : <span>Não aplicável</span>}
                </div>
              </div>

              {s.entregaveis.length > 0 && (
                <div className="servico__bloco">
                  <p className="servico__rotulo">Entregáveis ao cliente</p>
                  <ul className="checks checks--2">
                    {s.entregaveis.map(e => (
                      <li key={e}>
                        <Icon name="check" />
                        <span>{e}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <a
                className="btn btn--wpp"
                href={wa(whatsapp, `Olá! Gostaria de um orçamento para o serviço "${s.titulo}".`)}
                target="_blank"
                rel="noopener"
              >
                <WhatsappIcon /> Solicitar orçamento no WhatsApp
              </a>
            </div>
          </details>
        ))}
      </div>
    </>
  )
}
