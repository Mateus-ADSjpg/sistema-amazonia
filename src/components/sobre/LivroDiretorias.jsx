import { useState } from 'react'
import './LivroDiretorias.css'

// Diretorias anteriores em abas, como uma ata: cargo à esquerda, nomes à direita.
export default function LivroDiretorias({ diretorias, regionais }) {
  const [atual, setAtual] = useState(0)
  const d = diretorias[atual]

  return (
    <div className="livro">
      <div className="livro__abas" role="tablist" aria-label="Diretorias anteriores">
        {diretorias.map((item, i) => (
          <button
            key={item.periodo}
            type="button"
            role="tab"
            id={`livro-aba-${i}`}
            aria-selected={i === atual}
            aria-controls="livro-pagina"
            tabIndex={i === atual ? 0 : -1}
            onClick={() => setAtual(i)}
            onKeyDown={(e) => {
              const passo = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
              if (!passo) return
              const novo = (atual + passo + diretorias.length) % diretorias.length
              setAtual(novo)
              document.getElementById(`livro-aba-${novo}`)?.focus()
            }}
          >
            {item.periodo}
          </button>
        ))}
      </div>

      <div className="livro__pagina" role="tabpanel" id="livro-pagina" aria-labelledby={`livro-aba-${atual}`} key={d.periodo}>
        <h3>{d.nome}</h3>
        <dl>
          {d.cargos.map(([cargo, nome]) => (
            <div key={cargo}>
              <dt>{cargo}</dt>
              <dd>{nome}</dd>
            </div>
          ))}
        </dl>
      </div>

      {regionais?.length > 0 && (
        <aside className="livro__regionais">
          <h3>Saíram do Amazônia para a regional</h3>
          <ul>
            {regionais.map((r) => (
              <li key={r.nome}>
                <strong>{r.nome}</strong>
                <span>Diretor regional, {r.periodo}</span>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  )
}
