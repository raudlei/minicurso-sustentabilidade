// Validação oficial de CPF (dígitos verificadores), rejeitando sequências repetidas.
export function validarCpf(cpf) {
  const digitos = cpf.replace(/\D/g, '')
  if (digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) return false

  for (const posicao of [9, 10]) {
    let soma = 0
    for (let i = 0; i < posicao; i++) {
      soma += Number(digitos[i]) * (posicao + 1 - i)
    }
    const resto = (soma * 10) % 11
    const verificador = resto === 10 ? 0 : resto
    if (verificador !== Number(digitos[posicao])) return false
  }
  return true
}

// Aplica a máscara 000.000.000-00 conforme o usuário digita.
export function formatarCpf(valor) {
  const digitos = valor.replace(/\D/g, '').slice(0, 11)
  return digitos
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4')
}
