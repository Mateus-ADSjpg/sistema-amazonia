import './QuadroConquistas.css'

// Cor do selo pelo padrão conquistado.
function tipoDoPadrao(padrao) {
  const p = padrao.toLowerCase()
  if (p.includes('estrela') || p.includes('ouro')) return 'ouro'
  if (p.includes('prata')) return 'prata'
  if (p.includes('bronze')) return 'bronze'
  return 'base'
}

export function Selo({ padrao }) {
  const estrelas = padrao.match(/^(\d+) estrelas$/)
  return (
    <span className={`selo selo--${tipoDoPadrao(padrao)}`}>
      {estrelas ? (
        <>
          <span aria-hidden="true">{'★'.repeat(Number(estrelas[1]))}</span>
          <span className="sr-only">{padrao}</span>
        </>
      ) : (
        padrao.replace(/^Padrão /, '')
      )}
    </span>
  )
}

export default function QuadroConquistas({ grupos, ranking }) {
  return (
    <>
      <div className="conquistas">
        {grupos.map((g) => (
          <section key={g.nivel} className="conquistas__grupo">
            <header>
              <h3>{g.nivel}</h3>
              <span>{g.quem}</span>
            </header>
            <ol>
              {g.lista.map((c) => (
                <li key={`${c.ano}-${c.edicao}`} className={c.destaque ? 'conquistas__item--destaque' : undefined}>
                  <span className="conquistas__ano">{c.ano}</span>
                  <span className="conquistas__tema">
                    {c.tema}
                    <small>{c.edicao} Campori</small>
                    {c.destaque && <em>{c.destaque}</em>}
                  </span>
                  <Selo padrao={c.padrao} />
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>

      <div className="ranking">
        <h3>Ranking anual da Associação</h3>
        <ol>
          {ranking.map((r) => (
            <li key={r.ano}>
              <Selo padrao={r.padrao} />
              <span>{r.ano}</span>
            </li>
          ))}
        </ol>
      </div>
    </>
  )
}
