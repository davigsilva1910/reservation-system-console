import { conversorData, dataEHoraAtual } from "./utils.js";
import { DateTime } from "luxon";

const reservation = {
  ID: "99999999-9999-9999-9999-999999999991",
  createdAt: "2026-12-10T12:42:49.573Z",
  createdBy: "anonymous",
  modifiedAt: "2026-12-10T12:42:49.573Z",
  modifiedBy: "anonymous",
  room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  userResponsible_ID: "11111111-1111-1111-1111-111111111111",
  startReservation: "16:00:00",
  endReservation: "17:00:00",
  reason: "Daily Team Meeting",
  date: "2026-12-10",
  peopleQuantity: 4,
  status: "CONFIRMED"
}

const { agora: hoje, dataAtual } = dataEHoraAtual();

function isStartTimeAfterEndTime(start, end) {
  if (start >= end) {
    throw new Error("Horário de inicio da reserva não pode ser maior que o horário final da reserva")
  }
}

function dateCheck(date) {
  const dataReserva = DateTime.fromISO(
    `${date.date}T${date.startReservation}`,
    { zone: "America/Sao_Paulo" }
  );

  const dataAtual = DateTime.now().setZone("America/Sao_Paulo") // data de hoje

  if (dataReserva < dataAtual) {
    throw new Error("Data não pode ser menor que a data atual")
  }
}

export function validateReservation(date) {
  dataCheck(date)

  isStartTimeAfterEndTime(date.startReservation, date.endReservation)

  return {
    message: "Reserva criada com sucesso",
    dataReserva: conversorData(date.date),
    inicioReserva: date.startReservation,
    fimReserva: date.endReservation
  }
}

console.log(validateReservation(reservation));