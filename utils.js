import { DateTime } from "luxon";

export const intervaloMinimoEmMinutos = 30;
export function formatHour(startHour, startMinute, startSecond) {
  return `${String(startHour).padStart(2, "0")}:` +
    `${String(startMinute).padStart(2, "0")}:` +
    `${String(startSecond).padStart(2, "0")}`;
}

export function conversorData(data) {
  const date = data

  const ano = date.slice(0, 4)
  const mes = date.slice(5, 7);
  const dia = date.slice(8, 10)
  const newDateFormat = `${dia}/${mes}/${ano}`
  
  return newDateFormat
}

export function dataEHoraAtual() {
  const agora = DateTime.now().setZone("America/Sao_Paulo");

  return {
    agora,
    dataAtual: agora.toFormat("dd/MM/yyyy"),
    horaAtual: agora.toFormat("HH:mm:ss")
  };
}