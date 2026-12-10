import {
  ALBUM_ANTIGO,
  ATIVIDADES,
  CAPA_SOBRE,
  CONQUISTAS,
  DIRETORIA,
  DIRETORIAS_ANTERIORES,
  HISTORIA,
  IDEAIS,
  RANKING,
  REGIONAIS,
} from '../conteudo/sobre'
import { classeModelo, estaPreenchido, MODO_DESENVOLVIMENTO } from '../conteudo/util'
import { useTitulo } from '../hooks/useTitulo'
import { useBrilho } from '../hooks/useBrilho'
import CapaPagina from '../components/ui/CapaPagina'
import CarrosselPessoas from '../components/ui/CarrosselPessoas'
import Chamada from '../components/ui/Chamada'
import EmblemaAtividade from '../components/ui/EmblemaAtividade'
import Foto from '../components/ui/Foto'
import Revelar from '../components/ui/Revelar'
import Texto from '../components/ui/Texto'
import AlbumAntigo from '../components/sobre/AlbumAntigo'
import LivroDiretorias from '../components/sobre/LivroDiretorias'
import QuadroConquistas from '../components/sobre/QuadroConquistas'
import './Sobre.css'

export default function Sobre() {
  useTitulo('Nossa história')
  const brilho = useBrilho()
  // No site publicado, só entra quem já tem nome. Com poucas pessoas,
  // elas aparecem em destaque em vez do carrossel.
  const diretoria = DIRETORIA.filter((p) => estaPreenchido(p.nome) || MODO_DESENVOLVIMENTO)
  const emDestaque = diretoria.length <= 2

  return (
    <>
      <CapaPagina foto={CAPA_SOBRE.foto} sobretitulo="Sobre o clube" titulo={CAPA_SOBRE.titulo} texto={CAPA_SOBRE.texto} />

      {/* ---------- Introdução ---------- */}
      <section className="secao">
        <div className="container sobre-intro">
          <Revelar as="figure" efeito="esquerda" className="sobre-intro__foto copia">
            <Foto src={HISTORIA.foto} alt={HISTORIA.legendaFoto} proporcao="4 / 3" />
            <figcaption>{HISTORIA.legendaFoto}</figcaption>
          </Revelar>
          <div>
            <Revelar>
              <span className="sobretitulo">Como tudo começou</span>
            </Revelar>
            <Revelar atraso={80}>
              <h2 className="titulo-secao">
                De uma ideia a <em>uma tribo inteira</em>
              </h2>
            </Revelar>
            <div className="sobre-intro__texto">
              {HISTORIA.introducao.map((p, i) => (
                <Revelar as="p" key={i} className={`texto-grande ${classeModelo(p)}`} atraso={160 + i * 80}>
                  {p}
                </Revelar>
              ))}
              <Revelar as="blockquote" className="sobre-intro__citacao">
                <p>{HISTORIA.citacao.texto}</p>
                <cite>{HISTORIA.citacao.autor}</cite>
              </Revelar>
              <Revelar as="p" className="texto-grande">
                {HISTORIA.depoisDaCitacao}
              </Revelar>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Linha do tempo ---------- */}
      <section className="secao sobre-linha">
        <div className="container">
          <div className="cabeca-secao">
            <div>
              <Revelar>
                <span className="sobretitulo">Linha do tempo</span>
              </Revelar>
              <Revelar atraso={80}>
                <h2 className="titulo-secao">
                  Marcos da <em>nossa trilha</em>
                </h2>
              </Revelar>
            </div>
          </div>

          <ol className="linha-tempo">
            {HISTORIA.marcos.map((m, i) =>
              m.foto ? (
              <li key={m.ano} className="linha-tempo__item">
                <Revelar as="figure" efeito={i % 2 ? 'direita' : 'esquerda'} className={m.antiga ? 'linha-tempo__foto copia' : 'linha-tempo__foto'}>
                  <Foto src={m.foto} alt={m.legenda || m.titulo} proporcao="horizontal" tom={i % 2 ? 'var(--ouro-escuro)' : 'var(--mata)'} />
                  {m.legenda && <figcaption>{m.legenda}</figcaption>}
                </Revelar>
                <span className="linha-tempo__ponto" aria-hidden="true" />
                <Revelar className="linha-tempo__texto" atraso={120}>
                  <span className="linha-tempo__ano">{m.ano}</span>
                  <h3>{m.titulo}</h3>
                  <Texto as="p" valor={m.texto} />
                </Revelar>
              </li>
              ) : (
                <li key={m.ano} className="linha-tempo__nota">
                  <span className="linha-tempo__ponto" aria-hidden="true" />
                  <Revelar className="linha-tempo__nota-texto">
                    <span className="linha-tempo__ano-curto">{m.ano}</span>
                    <h3>{m.titulo}</h3>
                    <p>{m.texto}</p>
                  </Revelar>
                </li>
              ),
            )}
          </ol>
        </div>
      </section>

      {/* ---------- Álbum de antigamente ---------- */}
      <section className="secao">
        <div className="container">
          <div className="cabeca-secao">
            <div>
              <Revelar>
                <span className="sobretitulo">Álbum de antigamente</span>
              </Revelar>
              <Revelar atraso={80}>
                <h2 className="titulo-secao">
                  Do baú do <em>clube</em>
                </h2>
              </Revelar>
            </div>
            <Revelar className="cabeca-secao__lado" atraso={140}>
              <p className="sobre-dica">Fotos tiradas das páginas do álbum que o clube guarda desde 2002. Toque numa foto para ver maior.</p>
            </Revelar>
          </div>
          <AlbumAntigo capitulos={ALBUM_ANTIGO} />
        </div>
      </section>

      {/* ---------- Conquistas ---------- */}
      <section className="secao sobre-conquistas">
        <div className="container">
          <div className="cabeca-secao">
            <div>
              <Revelar>
                <span className="sobretitulo">Camporis e ranking</span>
              </Revelar>
              <Revelar atraso={80}>
                <h2 className="titulo-secao">
                  O que o clube <em>já conquistou</em>
                </h2>
              </Revelar>
            </div>
          </div>
          <Revelar>
            <QuadroConquistas grupos={CONQUISTAS} ranking={RANKING} />
          </Revelar>
        </div>
      </section>

      {/* ---------- O que fazemos ---------- */}
      <section className="secao">
        <div className="container">
          <div className="cabeca-secao">
            <div>
              <Revelar>
                <span className="sobretitulo">O que fazemos</span>
              </Revelar>
              <Revelar atraso={80}>
                <h2 className="titulo-secao">
                  Aprender, servir e <em>explorar</em>
                </h2>
              </Revelar>
            </div>
          </div>
          <div className="atividades">
            {ATIVIDADES.map((a, i) => (
              <Revelar key={a.titulo} className="atividade brilho" atraso={(i % 3) * 100} onPointerMove={brilho}>
                <span className="atividade__icone">
                  <EmblemaAtividade nome={a.desenho} imagem={a.imagem} />
                </span>
                <h3>{a.titulo}</h3>
                <p>{a.texto}</p>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Diretoria ---------- */}
      <section className="secao sobre-diretoria">
        <div className="container">
          <div className="cabeca-secao">
            <div>
              <Revelar>
                <span className="sobretitulo">Liderança</span>
              </Revelar>
              <Revelar atraso={80}>
                <h2 className="titulo-secao">
                  Nossa <em>diretoria</em>
                </h2>
              </Revelar>
            </div>
            {!emDestaque && (
              <Revelar className="cabeca-secao__lado" atraso={140}>
                <p className="sobre-dica">
                  Quem cuida do clube no dia a dia. Arraste para o lado ou use as setas para conhecer todo mundo.
                </p>
              </Revelar>
            )}
          </div>
          {emDestaque ? (
            <div className="diretoria-destaque">
              {diretoria.map((p) => (
                <Revelar as="figure" key={p.nome} className="diretoria-destaque__pessoa">
                  <Foto src={p.foto} alt={p.nome} proporcao="quadrada" />
                  <figcaption>
                    <strong>{p.nome}</strong>
                    <span>{p.cargo}</span>
                  </figcaption>
                </Revelar>
              ))}
            </div>
          ) : (
            <Revelar>
              <CarrosselPessoas pessoas={diretoria} rotulo="Diretoria do clube" />
            </Revelar>
          )}

          <div className="sobre-diretoria__antes">
            <Revelar>
              <h3 className="sobre-diretoria__subtitulo">Quem já esteve à frente do clube</h3>
            </Revelar>
            <Revelar atraso={80}>
              <LivroDiretorias diretorias={DIRETORIAS_ANTERIORES} regionais={REGIONAIS} />
            </Revelar>
          </div>
        </div>
      </section>

      {/* ---------- Ideais ---------- */}
      <section id="ideais" className="secao sobre-ideais grao">
        <div className="container">
          <div className="cabeca-secao">
            <div>
              <Revelar>
                <span className="sobretitulo">Ideais dos Desbravadores</span>
              </Revelar>
              <Revelar atraso={80}>
                <h2 className="titulo-secao">
                  O que <em>nos guia</em>
                </h2>
              </Revelar>
            </div>
          </div>

          <div className="ideais">
            <Revelar className="ideal ideal--voto">
              <span className="ideal__rotulo">Voto</span>
              <blockquote>{IDEAIS.voto}</blockquote>
            </Revelar>

            <Revelar className="ideal ideal--lei" atraso={100}>
              <span className="ideal__rotulo">Lei</span>
              <p className="ideal__intro">A Lei do Desbravador ordena-me:</p>
              <ol>
                {IDEAIS.lei.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </Revelar>

            {[
              ['Alvo', IDEAIS.alvo],
              ['Lema', IDEAIS.lema],
              ['Objetivo', IDEAIS.objetivo],
            ].map(([rotulo, texto], i) => (
              <Revelar key={rotulo} className={i === 2 ? 'ideal ideal--largo' : 'ideal'} atraso={i * 100}>
                <span className="ideal__rotulo">{rotulo}</span>
                <p className="ideal__frase">{texto}</p>
              </Revelar>
            ))}
          </div>
        </div>
      </section>

      <Chamada />
    </>
  )
}
