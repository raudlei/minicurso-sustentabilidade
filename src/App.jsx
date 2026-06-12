import { useState } from 'react'
import './App.css'
import Certificado from './components/Certificado'
import Entrada from './components/Entrada'
import Modulo from './components/Modulo'
import PainelModulos from './components/PainelModulos'
import { modulos } from './data/modulos'
import {
  ERRO_DADOS_NAO_CONFEREM,
  entrar,
  firebaseAtivo,
  sair,
  salvarProgresso,
} from './firebase'

export default function App() {
  const [participante, setParticipante] = useState(null)
  const [tela, setTela] = useState('entrada') // entrada | painel | modulo | certificado
  const [moduloAbertoId, setModuloAbertoId] = useState(null)
  const [erro, setErro] = useState('')

  async function aoEntrar(cadastro) {
    try {
      setErro('')
      const dados = await entrar(cadastro)
      setParticipante(dados)
      setTela('painel')
    } catch (e) {
      console.error(e)
      setErro(
        e.message === ERRO_DADOS_NAO_CONFEREM
          ? 'Este CPF já está cadastrado com outra data de nascimento. Confira os dados digitados.'
          : 'Não foi possível entrar agora. Verifique a conexão e tente novamente.',
      )
    }
  }

  async function aoSair() {
    const confirma = window.confirm(
      'Sair e liberar o aparelho para outro participante? Seu progresso já está salvo.',
    )
    if (!confirma) return
    try {
      await sair()
    } catch (e) {
      console.error(e)
    }
    setParticipante(null)
    setModuloAbertoId(null)
    setErro('')
    setTela('entrada')
  }

  function abrirModulo(id) {
    setModuloAbertoId(id)
    setTela('modulo')
  }

  async function concluirQuiz(resultado) {
    const cursoConcluido = modulos.every(
      (m) => m.id === moduloAbertoId || participante.progresso[m.id],
    )
    try {
      const atualizado = await salvarProgresso(
        participante,
        moduloAbertoId,
        resultado,
        cursoConcluido,
      )
      setParticipante(atualizado)
    } catch (e) {
      // Falha de rede não deve travar o participante na sessão presencial:
      // atualiza localmente e segue.
      console.error(e)
      setParticipante((p) => ({
        ...p,
        cursoConcluido,
        progresso: {
          ...p.progresso,
          [moduloAbertoId]: { ...resultado, concluidoEm: new Date().toISOString() },
        },
      }))
    }
    setTela(cursoConcluido ? 'certificado' : 'painel')
  }

  const moduloAberto = modulos.find((m) => m.id === moduloAbertoId)

  return (
    <div className="app">
      {participante && (
        <header className="barra-topo">
          <span className="barra-topo-titulo">🌱 Sustentabilidade Digital</span>
          <button className="botao-sair" onClick={aoSair}>
            Sair
          </button>
        </header>
      )}

      {!firebaseAtivo && (
        <div className="aviso-demo">
          Modo demonstração: Firebase não configurado — o progresso fica apenas neste navegador.
        </div>
      )}

      {tela === 'entrada' && <Entrada aoEntrar={aoEntrar} erro={erro} />}

      {tela === 'painel' && participante && (
        <PainelModulos
          participante={participante}
          aoAbrirModulo={abrirModulo}
          aoVerCertificado={() => setTela('certificado')}
        />
      )}

      {tela === 'modulo' && moduloAberto && (
        <Modulo
          modulo={moduloAberto}
          indice={modulos.indexOf(moduloAberto)}
          aoConcluirQuiz={concluirQuiz}
          aoVoltar={() => setTela('painel')}
        />
      )}

      {tela === 'certificado' && participante && (
        <Certificado participante={participante} aoVoltar={() => setTela('painel')} />
      )}
    </div>
  )
}
