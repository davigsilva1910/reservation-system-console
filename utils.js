// Função para formatação de horário
export function formatHour(startHour, startMinute, startSecond) {
  return `${String(startHour).padStart(2, "0")}:` +
    `${String(startMinute).padStart(2, "0")}:` +
    `${String(startSecond).padStart(2, "0")}`;
}

// Conversor de data para 'DD/MM/AAAA'
export function conversorData(data) {
  const date = data

  const ano = date.slice(0, 4)
  const mes = date.slice(5, 7);
  const dia = date.slice(8, 10)
  const newDateFormat = `${dia}/${mes}/${ano}`
  
  return newDateFormat
}

// Função para pegar data e hora atual
export function dataEHoraAtual() {
  const agora = new Date();

  return {
    agora,
    dataAtual: agora.toLocaleDateString("pt-BR"),
    horaAtual: agora.toLocaleTimeString("pt-BR", {
      timeZone: "America/Sao_Paulo"
    })
  }
}