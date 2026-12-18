import { conversorData, dataEHoraAtual } from "./utils.js";
import { DateTime } from "luxon";
import { rooms } from "./room.js";

const { agora: hoje, dataAtual } = dataEHoraAtual();

// Verifica se o horário de inicio da reserva é maior que o horário final
function isStartTimeAfterEndTime(start, end) {
  if (start >= end) {
    throw new Error("Horário de inicio da reserva não pode ser maior que o horário final da reserva")
  }
}

// Verifica se a data da reserva é válida (se não está no passado, por exemplo)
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

// Verifica sobreposição de reserva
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

// Validação de sala existente, capacidade e status da sala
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

// Função que irá validar a reserva contendo todas as outras validações
export function validateReservation(reservation, createdReservations) {
  const date = reservation.date
  dateCheck(reservation)

  isStartTimeAfterEndTime(reservation.startReservation, reservation.endReservation)

  reservationOverlap(reservation, createdReservations)

  roomValidation(reservation)
}