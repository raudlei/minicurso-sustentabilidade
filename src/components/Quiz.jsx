import { useState } from 'react'

export default function Quiz({ perguntas, aoFinalizar }) {
  const [atual, setAtual] = useState(0)
  const [selecionada, setSelecionada] = useState(null)
  const [respondida, setRespondida] = useState(false)
  const [acertos, setAcertos] = useState(0)

  const pergunta = perguntas[atual]
  const ultima = atual === perguntas.length - 1
  const acertou = selecionada === pergunta.correta

  function confirmar() {
    if (selecionada === null) return
    setRespondida(true)
    if (selecionada === pergunta.correta) setAcertos((a) => a + 1)
  }

  function avancar() {
    if (ultima) {
      aoFinalizar({ acertos, total: perguntas.length })
      return
    }
    setAtual((a) => a + 1)
    setSelecionada(null)
    setRespondida(false)
  }

  return (
    <div className="quiz">
      <p className="quiz-contador">
        Pergunta {atual + 1} de {perguntas.length}
      </p>
      <h2>{pergunta.pergunta}</h2>

      <ul className="quiz-opcoes">
        {pergunta.opcoes.map((opcao, i) => {
          let classe = 'quiz-opcao'
          if (respondida && i === pergunta.correta) classe += ' correta'
          else if (respondida && i === selecionada) classe += ' incorreta'
          else if (!respondida && i === selecionada) classe += ' selecionada'
          return (
            <li key={opcao}>
              <button
                className={classe}
                disabled={respondida}
                onClick={() => setSelecionada(i)}
              >
                {opcao}
              </button>
            </li>
          )
        })}
      </ul>

      {respondida && (
        <div className={acertou ? 'quiz-feedback acerto' : 'quiz-feedback erro-resposta'}>
          <strong>{acertou ? '✓ Correto!' : '✗ Não foi dessa vez.'}</strong>
          <p>{pergunta.explicacao}</p>
        </div>
      )}

      {!respondida ? (
        <button className="botao-primario" onClick={confirmar} disabled={selecionada === null}>
          Confirmar resposta
        </button>
      ) : (
        <button className="botao-primario" onClick={avancar}>
          {ultima ? 'Concluir módulo ✓' : 'Próxima pergunta →'}
        </button>
      )}
    </div>
  )
}
