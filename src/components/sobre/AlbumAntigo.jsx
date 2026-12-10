import { useState } from 'react'
import Foto from '../ui/Foto'
import Lightbox from '../ui/Lightbox'
import './AlbumAntigo.css'

const VISIVEIS = 8

// Fotos antigas em capítulos, com cara de cópia revelada: borda clara,
// cada uma um pouco torta. Clicar abre em tela cheia.
export default function AlbumAntigo({ capitulos }) {
  const [aberta, setAberta] = useState(null) // { capitulo, indice }
  const [abertos, setAbertos] = useState({})

  return (
    <div className="album-antigo">
      {capitulos.map((cap, c) => {
        const todas = abertos[c] || cap.fotos.length <= VISIVEIS + 2
        const fotos = todas ? cap.fotos : cap.fotos.slice(0, VISIVEIS)
        return (
          <section key={cap.titulo} className="album-antigo__capitulo" aria-label={cap.titulo}>
            <header className="album-antigo__cabeca">
              <h3>{cap.titulo}</h3>
              <span>{cap.periodo}</span>
              <span className="album-antigo__conta">{cap.fotos.length} fotos</span>
            </header>
            <ul className="album-antigo__fotos">
              {fotos.map((f, i) => (
                <li key={f.src} style={{ '--giro': `${GIROS[i % GIROS.length]}deg` }}>
                  <button type="button" onClick={() => setAberta({ capitulo: c, indice: i })} aria-label={`Ampliar: ${f.legenda || `foto ${i + 1}`}`}>
                    <Foto src={f.src} alt={f.legenda} proporcao="4 / 3" />
                  </button>
                </li>
              ))}
            </ul>
            {!todas && (
              <button type="button" className="botao botao--vazado album-antigo__mais" onClick={() => setAbertos((a) => ({ ...a, [c]: true }))}>
                Ver as outras {cap.fotos.length - VISIVEIS} fotos
              </button>
            )}
          </section>
        )
      })}

      {aberta && (
        <Lightbox
          fotos={capitulos[aberta.capitulo].fotos}
          indice={aberta.indice}
          aoMudar={(indice) => setAberta((a) => ({ ...a, indice }))}
          aoFechar={() => setAberta(null)}
        />
      )}
    </div>
  )
}

const GIROS = [-1.6, 1.1, -0.6, 1.8, -1.2, 0.7, -1.9, 1.4]
