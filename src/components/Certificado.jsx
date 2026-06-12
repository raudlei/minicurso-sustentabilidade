import { modulos } from '../data/modulos'

export default function Certificado({ participante, aoVoltar }) {
  const totalAcertos = modulos.reduce(
    (soma, m) => soma + (participante.progresso[m.id]?.acertos ?? 0),
    0,
  )
  const totalPerguntas = modulos.reduce(
    (soma, m) => soma + (participante.progresso[m.id]?.total ?? m.quiz.length),
    0,
  )
  const aproveitamento = totalPerguntas ? Math.round((totalAcertos / totalPerguntas) * 100) : 0
  const data = new Date().toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="certificado-pagina">
      <div className="certificado">
        <span className="certificado-emoji">🎓</span>
        <p className="certificado-rotulo">Certificado de conclusão</p>
        <h1>{participante.nome}</h1>
        <p className="certificado-cpf">CPF {participante.cpf}</p>
        <p className="certificado-texto">
          concluiu o minicurso <strong>Sustentabilidade Digital</strong>, com {modulos.length}{' '}
          módulos sobre o impacto ambiental da tecnologia e práticas de consumo responsável
          (ODS 12), com {aproveitamento}% de aproveitamento nas avaliações.
        </p>
        <p className="certificado-data">Belo Horizonte, {data}</p>
        <p className="certificado-rodape">
          Atividade Extensionista — ODS 12: assegurar padrões de produção e consumo sustentáveis
        </p>
      </div>

      <div className="certificado-acoes">
        <button className="botao-primario" onClick={() => window.print()}>
          🖨️ Salvar / imprimir
        </button>
        <button className="botao-voltar" onClick={aoVoltar}>
          ← Voltar aos módulos
        </button>
      </div>
    </div>
  )
}
