import { initializeApp } from 'firebase/app'
import { getAuth, signInAnonymously, signOut } from 'firebase/auth'
import { doc, getDoc, getFirestore, serverTimestamp, setDoc } from 'firebase/firestore'

// A config web do Firebase não é segredo (vai no bundle do navegador de
// qualquer forma), mas fica em .env para o repositório público ficar limpo.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// Sem .env configurado o app roda em "modo demonstração": tudo funciona,
// mas o progresso fica apenas no localStorage deste navegador.
export const firebaseAtivo = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)

let auth = null
let db = null

if (firebaseAtivo) {
  const app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  db = getFirestore(app)
}

const CHAVE_LOCAL = 'sustentabilidade-digital:participante'

// Lançado quando o CPF já está cadastrado com outra data de nascimento.
export const ERRO_DADOS_NAO_CONFEREM = 'dados-nao-conferem'

export async function entrar({ nome, dataNascimento, cpf, setor }) {
  if (!firebaseAtivo) {
    const local = lerLocal()
    const participante = {
      id: 'local',
      nome,
      dataNascimento,
      cpf,
      setor,
      progresso: local?.progresso ?? {},
      cursoConcluido: local?.cursoConcluido ?? false,
    }
    salvarLocal(participante)
    return participante
  }

  await signInAnonymously(auth)

  // O documento é chaveado pelo CPF: assim o participante recupera o próprio
  // progresso (e o certificado) em qualquer aparelho. A data de nascimento
  // funciona como conferência de identidade antes de restaurar o registro.
  const id = cpf.replace(/\D/g, '')
  const ref = doc(db, 'participantes', id)
  const existente = await getDoc(ref)
  const dados = existente.exists() ? existente.data() : {}

  if (existente.exists() && dados.dataNascimento && dados.dataNascimento !== dataNascimento) {
    throw new Error(ERRO_DADOS_NAO_CONFEREM)
  }

  await setDoc(
    ref,
    {
      nome,
      dataNascimento,
      cpf,
      setor,
      criadoEm: dados.criadoEm ?? serverTimestamp(),
      ultimoAcessoEm: serverTimestamp(),
    },
    { merge: true },
  )

  return {
    id,
    nome,
    dataNascimento,
    cpf,
    setor,
    progresso: dados.progresso ?? {},
    cursoConcluido: dados.cursoConcluido ?? false,
  }
}

export async function salvarProgresso(participante, moduloId, resultadoQuiz, cursoConcluido) {
  const progresso = {
    ...participante.progresso,
    [moduloId]: {
      acertos: resultadoQuiz.acertos,
      total: resultadoQuiz.total,
      concluidoEm: new Date().toISOString(),
    },
  }
  const atualizado = { ...participante, progresso, cursoConcluido }

  if (!firebaseAtivo) {
    salvarLocal(atualizado)
    return atualizado
  }

  await setDoc(
    doc(db, 'participantes', participante.id),
    {
      progresso,
      cursoConcluido,
      ...(cursoConcluido ? { cursoConcluidoEm: serverTimestamp() } : {}),
    },
    { merge: true },
  )
  return atualizado
}

// Encerra a sessão para liberar o aparelho para o próximo participante.
// No Firebase isso descarta a sessão anônima (o registro permanece no Firestore);
// no modo demonstração, limpa o progresso guardado neste navegador.
export async function sair() {
  if (firebaseAtivo) {
    await signOut(auth)
  } else {
    localStorage.removeItem(CHAVE_LOCAL)
  }
}

function lerLocal() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_LOCAL))
  } catch {
    return null
  }
}

function salvarLocal(participante) {
  localStorage.setItem(CHAVE_LOCAL, JSON.stringify(participante))
}
