import { conversorData, dataEHoraAtual } from "./utils.js";
import { DateTime } from "luxon";

const { agora: hoje, dataAtual } = dataEHoraAtual();

function isStartTimeAfterEndTime(start, end) {
  if (start >= end) {
    throw new Error("Horário de inicio da reserva não pode ser maior que o horário final da reserva")
  }
}

function dateCheck(reservation) {
  const dataReserva = DateTime.fromISO(
    `${reservation.date}T${reservation.startReservation}`,
    { zone: "America/Sao_Paulo" }
  );

  const dataAtual = DateTime.now().setZone("America/Sao_Paulo") // data de hoje

  if (dataReserva < dataAtual) {
    throw new Error("Data não pode ser menor que a data atual")
  }
}

function reservationOverlap(reservation, createdReservations) {

  for (let i = 0; i < createdReservations.length; i++) {
    const horaInicioReservaConfirmada = createdReservations[i].inicio_reserva
    const horaFinalReservaConfirmada = createdReservations[i].fim_reserva
  
    if (
      reservation.startReservation < horaFinalReservaConfirmada &&
      reservation.endReservation > horaInicioReservaConfirmada &&
      reservation.room_ID === createdReservations[i].id_sala &&
      reservation.date === createdReservations[i].data
    ) {
      throw new Error(`Há uma sobreposição de horário na sala ${createdReservations[i].sala}`);
    }
  }
}



export function validateReservation(reservation, createdReservations) {
  const date = reservation.date
  dateCheck(reservation)
  
  isStartTimeAfterEndTime(reservation.startReservation, reservation.endReservation)

  reservationOverlap(reservation, createdReservations)

  return {
    message: "Reserva criada com sucesso",
    dataReserva: conversorData(date),
    inicioReserva: reservation.startReservation,
    fimReserva: reservation.endReservation
  }
}