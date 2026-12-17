import { DateTime } from "luxon";
import {createdReservations} from "./reservations.js"
import {rooms} from "./room.js"
import {conversorData} from "./utils.js"

function isStartTimeAfterEndTime(start, end) {
  if (start >= end) {
    throw new Error("Horário de inicio da reserva não pode ser maior que o horário final da reserva")
  }
}

function dateCheck(reserva) {
  const dataReserva = DateTime.fromISO(
    `${reserva.date}T${reserva.startReservation}`,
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

function validateRoomCapacity (reserva) {
    // acha a sala
    const sala = rooms.find(room => room.ID === reserva.room_ID)
    if (!sala) {
        throw new Error("Sala não encontrada")
    }
    if (!Number.isInteger(reserva.peopleQuantity) || reserva.peopleQuantity <= 0) {
        throw new Error ("A quantidade de pessoas deve ser um número inteiro positvo")
    }
    // compara a quantidade de pessoas da reserva com a capacidade da sala
    if (reserva.peopleQuantity > sala.capacity) {
        throw new Error ("A quantidade de pessoas da reserva ultrapassa a capacidade da sala")
    }
}

export function validateReservation(reserva) {
  dateCheck(reserva)
  isStartTimeAfterEndTime(reserva.startReservation, reserva.endReservation)
  reservationOverlap(reserva)
  validateRoomCapacity(reserva)

  return {
    message: "Reserva criada com sucesso",
    dataReserva: conversorData(reserva.date),
    inicioReserva: reserva.startReservation,
    fimReserva: reserva.endReservation
  }
}
