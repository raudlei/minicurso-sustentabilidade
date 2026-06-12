import { useState } from 'react'
import { formatarCpf, validarCpf } from '../utils/cpf'

export default function Entrada({ aoEntrar, erro }) {
  const [nome, setNome] = useState('')
  const [dataNascimento, setDataNascimento] = useState('')
  const [cpf, setCpf] = useState('')
  const [setor, setSetor] = useState('')
  const [erroForm, setErroForm] = useState('')
  const [enviando, setEnviando] = useState(false)

  function validar() {
    if (nome.trim().split(/\s+/).length < 2) {
      return 'Informe o nome completo (nome e sobrenome) — ele sai no certificado.'
    }
    if (!dataNascimento) {
      return 'Informe a data de nascimento.'
    }
    const nascimento = new Date(`${dataNascimento}T00:00:00`)
    const hoje = new Date()
    if (nascimento >= hoje || hoje.getFullYear() - nascimento.getFullYear() > 120) {
      return 'Data de nascimento inválida.'
    }
    if (!validarCpf(cpf)) {
      return 'CPF inválido — confira os números digitados.'
    }
    return ''
  }

  async function enviar(e) {
    e.preventDefault()
    const problema = validar()
    setErroForm(problema)
    if (problema) return

    setEnviando(true)
    await aoEntrar({
      nome: nome.trim(),
      dataNascimento,
      cpf,
      setor: setor.trim(),
    })
    setEnviando(false)
  }

  return (
    <div className="entrada">
      <div className="entrada-hero">
        <span className="entrada-emoji">🌱</span>
        <h1>Sustentabilidade Digital</h1>
        <p>
          Minicurso rápido sobre como a tecnologia que usamos todos os dias impacta o meio
          ambiente — e o que podemos fazer a respeito, começando hoje.
        </p>
        <ul className="entrada-info">
          <li>4 módulos curtos com quiz</li>
          <li>~20 minutos no total</li>
          <li>Certificado de conclusão na tela</li>
        </ul>
      </div>

      <form className="entrada-form" onSubmit={enviar}>
        <label>
          Nome completo
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Como você quer aparecer no certificado"
            required
            maxLength={80}
          />
        </label>
        <label>
          Data de nascimento
          <input
            type="date"
            value={dataNascimento}
            onChange={(e) => setDataNascimento(e.target.value)}
            required
          />
        </label>
        <label>
          CPF
          <input
            type="text"
            inputMode="numeric"
            value={cpf}
            onChange={(e) => setCpf(formatarCpf(e.target.value))}
            placeholder="000.000.000-00"
            required
            maxLength={14}
          />
        </label>
        <label>
          Setor <span className="opcional">(opcional)</span>
          <input
            type="text"
            value={setor}
            onChange={(e) => setSetor(e.target.value)}
            placeholder="Ex.: Financeiro, TI, Comercial..."
            maxLength={40}
          />
        </label>
        <button type="submit" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Começar o minicurso'}
        </button>
        {(erroForm || erro) && <p className="erro">{erroForm || erro}</p>}
      </form>

      <footer className="entrada-rodape">
        Atividade Extensionista — ODS 12: consumo e produção responsáveis
      </footer>
    </div>
  )
}
