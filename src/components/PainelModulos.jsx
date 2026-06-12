import { modulos } from '../data/modulos'

export default function PainelModulos({ participante, aoAbrirModulo, aoVerCertificado }) {
  const concluidos = modulos.filter((m) => participante.progresso[m.id]).length
  const percentual = Math.round((concluidos / modulos.length) * 100)

  return (
    <div className="painel">
      <header className="painel-cabecalho">
        <div>
          <h1>Olá, {participante.nome.split(' ')[0]} 👋</h1>
          <p>
            {concluidos === 0
              ? 'Escolha um módulo para começar.'
              : concluidos === modulos.length
                ? 'Você concluiu todos os módulos!'
                : `${concluidos} de ${modulos.length} módulos concluídos — continue!`}
          </p>
        </div>
        <div className="progresso-circulo" aria-label={`${percentual}% concluído`}>
          {percentual}%
        </div>
      </header>

      <div className="barra-progresso">
        <div className="barra-progresso-preenchida" style={{ width: `${percentual}%` }} />
      </div>

      <ul className="lista-modulos">
        {modulos.map((modulo, indice) => {
          const resultado = participante.progresso[modulo.id]
          return (
            <li key={modulo.id}>
              <button className="cartao-modulo" onClick={() => aoAbrirModulo(modulo.id)}>
                <span className="cartao-icone">{modulo.icone}</span>
                <span className="cartao-textos">
                  <span className="cartao-titulo">
                    Módulo {indice + 1}: {modulo.titulo}
                  </span>
                  <span className="cartao-resumo">{modulo.resumo}</span>
                </span>
                <span className={resultado ? 'cartao-status concluido' : 'cartao-status'}>
                  {resultado ? `✓ ${resultado.acertos}/${resultado.total}` : 'Iniciar'}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      {concluidos === modulos.length && (
        <button className="botao-certificado" onClick={aoVerCertificado}>
          🎓 Ver meu certificado
        </button>
      )}
    </div>
  )
}
