import { conversorData, dataEHoraAtual } from "./utils.js";
import { DateTime } from "luxon";

const reservation = {
  ID: "99999999-9999-9999-9999-999999999991",
  createdAt: "2026-12-11T12:42:49.573Z",
  createdBy: "anonymous",
  modifiedAt: "2026-12-11T12:42:49.573Z",
  modifiedBy: "anonymous",
  room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  userResponsible_ID: "11111111-1111-1111-1111-111111111111",
  startReservation: "09:00:00",
  endReservation: "10:30:00",
  reason: "Daily Team Meeting",
  date: "2026-12-11",
  peopleQuantity: 4,
  status: "CONFIRMED"
}

const createdReservations = [
  {
    ID: "99999999-9999-9999-9999-999999999998",
    createdAt: "2026-12-11T09:30:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-11T09:30:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    userResponsible_ID: "88888888-8888-8888-8888-888888888888",
    startReservation: "10:00:00",
    endReservation: "11:30:00",
    reason: "Product Backlog Review",
    date: "2026-12-11",
    peopleQuantity: 7,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999999",
    createdAt: "2026-12-11T12:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-11T12:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "dddddddd-dddd-dddd-dddd-dddddddddddd",
    userResponsible_ID: "99999999-9999-9999-9999-999999999999",
    startReservation: "14:30:00",
    endReservation: "16:00:00",
    reason: "Technical Workshop",
    date: "2026-12-11",
    peopleQuantity: 9,
    status: "CONFIRMED"
  }
]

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



export function validateReservation(reservation) {
  const date = reservation.date
  dateCheck(date)
  
  isStartTimeAfterEndTime(reservation.startReservation, reservation.endReservation)

  reservationOverlap(reservation.s,tartReservation, reservation.endReservation)

  return {
    message: "Reserva criada com sucesso",
    dataReserva: conversorData(date),
    inicioReserva: reservation.startReservation,
    fimReserva: reservation.endReservation
  }
}

// console.log(validateReservation(reservation));