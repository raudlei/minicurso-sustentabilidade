import { useState } from 'react'
import Quiz from './Quiz'

export default function Modulo({ modulo, indice, aoConcluirQuiz, aoVoltar }) {
  const [mostrandoQuiz, setMostrandoQuiz] = useState(false)

  return (
    <div className="modulo">
      <button className="botao-voltar" onClick={aoVoltar}>
        ← Voltar aos módulos
      </button>

      <header className="modulo-cabecalho">
        <span className="modulo-icone">{modulo.icone}</span>
        <div>
          <p className="modulo-rotulo">Módulo {indice + 1}</p>
          <h1>{modulo.titulo}</h1>
        </div>
      </header>

      {!mostrandoQuiz ? (
        <>
          {modulo.secoes.map((secao) => (
            <section key={secao.titulo} className="modulo-secao">
              <h2>{secao.titulo}</h2>
              <p>{secao.texto}</p>
            </section>
          ))}
          <button className="botao-primario" onClick={() => setMostrandoQuiz(true)}>
            Fazer o quiz do módulo →
          </button>
        </>
      ) : (
        <Quiz perguntas={modulo.quiz} aoFinalizar={aoConcluirQuiz} />
      )}
    </div>
  )
}
