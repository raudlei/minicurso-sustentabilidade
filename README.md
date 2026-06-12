# 🌱 Sustentabilidade Digital — Minicurso

Plataforma web de minicurso sobre o impacto ambiental da tecnologia, desenvolvida como
**Atividade Extensionista** (ODS 12 — assegurar padrões de produção e consumo sustentáveis,
Meta 12.8).

**4 módulos curtos, cada um com quiz de fixação:**

1. 🖥️ Vida útil do hardware — manutenção, upgrade e reuso em vez de troca
2. ⚡ Consumo de energia em TI — suspensão automática e desligamento fora do expediente
3. 📄 Redução de impressão — assinatura digital e fluxo sem papel
4. ♻️ Descarte ecológico (e-lixo) — logística reversa e descarte responsável

Na entrada, o participante se identifica com **nome completo, data de nascimento e CPF**
(validado com dígitos verificadores) — como o login é anônimo, esses dados identificam a
pessoa no certificado e facilitam localizar o registro no Firestore para reimpressão.
Ao concluir os 4 módulos, o participante recebe um certificado na tela com nome, CPF e
percentual de aproveitamento. O progresso de cada participante é gravado no Firestore,
permitindo medir a adesão (quantos iniciaram, quantos concluíram, acertos nos quizzes).

## Stack

- **Frontend:** React + Vite
- **Backend:** Firebase (Authentication anônimo + Cloud Firestore), via SDK client-side
- **Hospedagem:** Firebase Hosting

## Rodando localmente

```bash
npm install
npm run dev
```

Sem o `.env` configurado, o app roda em **modo demonstração** (progresso só no navegador,
nada é enviado ao Firebase) — útil para testar a interface.

## Configurando o Firebase

1. Crie um projeto em [console.firebase.google.com](https://console.firebase.google.com) (plano Spark, gratuito).
2. Ative **Authentication → Método de login → Anônimo**.
3. Crie um banco **Cloud Firestore** (modo produção).
4. Em **Configurações do projeto → Seus apps**, registre um app Web e copie a configuração.
5. Copie `.env.example` para `.env` e preencha com os valores copiados.
6. Publique as regras de segurança (arquivo `firestore.rules`):

```bash
npm install -g firebase-tools
firebase login
firebase use SEU_PROJECT_ID
firebase deploy --only firestore:rules
```

## Deploy no Firebase Hosting

```bash
npm run build
firebase deploy --only hosting
```

A URL pública (`https://SEU_PROJECT_ID.web.app`) pode ser transformada em QR code para a
sessão presencial.

## Segurança (repositório público)

- `.env`, credenciais de service account e `.firebase/` estão no `.gitignore` — **nunca commitar**.
- A configuração web do Firebase (`apiKey` etc.) não é segredo (ela vai no bundle do navegador),
  mas a proteção dos dados vem das **regras do Firestore**: os documentos são chaveados pelo CPF
  e só são acessíveis por usuários autenticados que conheçam o CPF exato (`get` direto — a
  listagem da coleção é negada, então não há como enumerar os registros). O app ainda confere a
  data de nascimento antes de restaurar um registro existente.
- As métricas agregadas são consultadas apenas pelo dono do projeto, no console do Firebase.
- O cadastro guarda dados pessoais (nome, data de nascimento e CPF): use-os apenas para a
  emissão/reimpressão dos certificados e exclua a coleção após o fim da atividade.

## Estrutura dos dados (Firestore)

```
participantes/{cpfSomenteDigitos}
  nome: string
  dataNascimento: string (AAAA-MM-DD)
  cpf: string (000.000.000-00)
  setor: string
  criadoEm: timestamp
  ultimoAcessoEm: timestamp
  progresso:
    {moduloId}: { acertos, total, concluidoEm }
  cursoConcluido: boolean
  cursoConcluidoEm: timestamp
```

### Reimpressão de certificado

O participante acessa o site de **qualquer dispositivo** e entra com os mesmos CPF e data
de nascimento: o progresso é restaurado e, se o curso estiver concluído, o certificado fica
disponível para reimpressão. Se a data de nascimento não conferir com o cadastro, a entrada
é recusada.
