import { conversorData, dataEHoraAtual } from "./utils.js";
import { DateTime } from "luxon";
import { rooms } from "./room.js";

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

function roomValidation(reservation) {
  const reservedRoomID = reservation.room_ID

  const existingRoomID = []
  for (let i = 0; i < rooms.length; i++) {
    existingRoomID.push(rooms[i].ID)
  }

  if (!existingRoomID.includes(reservedRoomID)) {
    throw new Error("A sala escolhida não existe")
  }

  const roomIndex = existingRoomID.indexOf(reservedRoomID)

  if (rooms[roomIndex].status === "MAINTENANCE" || rooms[roomIndex].status === "INACTIVE") {
    throw new Error(`Sala não pode reservar, pois está ${rooms[roomIndex].status}`)
  }

  if(reservation.peopleQuantity > rooms[roomIndex].capacity) {
    throw new Error(`Não é possível realizar uma reserva para ${reservation.peopleQuantity} pessoas nesta sala. A sala só pode ser reservada para até no máximo ${rooms[roomIndex].capacity} pessoas`)
  }
}

export function validateReservation(reservation, createdReservations) {
  const date = reservation.date
  dateCheck(reservation)

  isStartTimeAfterEndTime(reservation.startReservation, reservation.endReservation)

  reservationOverlap(reservation, createdReservations)

  roomValidation(reservation)

  return {
    message: "Reserva criada com sucesso",
    dataReserva: conversorData(date),
    inicioReserva: reservation.startReservation,
    fimReserva: reservation.endReservation
  }
}

// const reservation_room_id = "ffffffff-ffff-ffff-ffff-ffffffffffff"

// const salasExistentes = []
// for (let i = 0; i < rooms.length; i++) {
//   salasExistentes.push(rooms[i].ID)
// }

// console.log(salasExistentes)

// if (!salasExistentes.includes(reservation_room_id)) {
//   console.log("SALA NÃO EXISTE")
// }

// const roomIndex = salasExistentes.indexOf(reservation_room_id)

// if (rooms[roomIndex].status === "MAINTENANCE" || rooms[roomIndex].status === "INACTIVE") {
//   console.log("SALA NÃO PODE SER RESERVADA")
// }