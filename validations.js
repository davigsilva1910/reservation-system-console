import { conversorData, dataEHoraAtual } from "./utils.js";
import { DateTime } from "luxon";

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

function reservationOverlap(start, end) {
  
  for (let i = 0; i < createdReservations.length; i++) {
    const horaInicioReservaConfirmada = createdReservations[i].startReservation
    const horaFinalReservaConfirmada = createdReservations[i].endReservation
  
    if (
      start < horaFinalReservaConfirmada &&
      end > horaInicioReservaConfirmada
    ) {
      throw new Error("Há uma sobreposição de reserva");
    }
  }
}



export function validateReservation(date) {
  dateCheck(date)
  
  isStartTimeAfterEndTime(date.startReservation, date.endReservation)

  reservationOverlap(date.startReservation, date.endReservation)

  return {
    message: "Reserva criada com sucesso",
    dataReserva: conversorData(date.date),
    inicioReserva: date.startReservation,
    fimReserva: date.endReservation
  }
}
