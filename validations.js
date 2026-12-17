import { conversorData, dataEHoraAtual } from "./utils.js";
import { DateTime } from "luxon";
import {createdReservations} from "./reservations.js"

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

function reservationOverlap(reserva) {
  
  for (let i = 0; i < createdReservations.length; i++) {
    const horaInicioReservaConfirmada = createdReservations[i].startReservation
    const horaFinalReservaConfirmada = createdReservations[i].endReservation
    const salaReservaConfirmada = createdReservations[i].room_ID
    const dataReservaConfirmada = createdReservations[i].date
  
    if (
      reserva.startReservation < horaFinalReservaConfirmada &&
      reserva.endReservation > horaInicioReservaConfirmada &&
      reserva.room_ID === salaReservaConfirmada &&
      reserva.date === dataReservaConfirmada
    ) {
      throw new Error("Há uma sobreposição de reserva");
    }
  }
}



export function validateReservation(date) {
  dateCheck(date)
  
  isStartTimeAfterEndTime(date.startReservation, date.endReservation)

  reservationOverlap(date)

  return {
    message: "Reserva criada com sucesso",
    dataReserva: conversorData(date.date),
    inicioReserva: date.startReservation,
    fimReserva: date.endReservation
  }
}
