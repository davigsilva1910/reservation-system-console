import { conversorData, dataEHoraAtual } from "./utils.js";
import { DateTime } from "luxon";
import { rooms } from "./room.js";
import { maximoDiasFuturos } from "./config.js";
import { agendaHorariosDisponiveis } from "./agenda.js";

// const { agora: hoje, dataAtual } = dataEHoraAtual();

// Verifica se o horário de inicio da reserva é maior que o horário final
function isStartTimeAfterEndTime(start, end) {
  if (start >= end) {
    throw new Error("Horário de inicio da reserva não pode ser maior que o horário final da reserva")
  }
}

// Verifica se a data da reserva é válida (se não está no passado, por exemplo)
function dateCheck(reservation) {

  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

  // Verifica se data está no formato esperado
  if (!dateRegex.test(reservation.date)) {
    throw new Error("O formato da data deve ser 'AAAA-MM-DD'")
  }

  const timeRegex = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/;

  // Verifica se o horário está no formato esperado
  if (!timeRegex.test(reservation.startReservation) || !timeRegex.test(reservation.endReservation)) {
    throw new Error("O formato do horário deve ser 'HH:mm:ss'")
  }

  // Verificação de horários existentes
  const inicioValido = DateTime.fromFormat(
    reservation.startReservation,
    "HH:mm:ss",
    { zone: "America/Sao_Paulo" }
  );

  const fimValido = DateTime.fromFormat(
    reservation.endReservation,
    "HH:mm:ss",
    { zone: "America/Sao_Paulo" }
  );

  if (!inicioValido.isValid || !fimValido.isValid) {
    throw new Error("Horário de início ou término inválido");
  }

  const dataReserva = DateTime.fromISO(
    `${reservation.date}T${reservation.startReservation}`,
    { zone: "America/Sao_Paulo" }
  );

  // Verificação de validade de data e horário
  // Verifica se a biblioteca conseguiu interpretar a data
  // Não verifica o formato
  if (!dataReserva.isValid) {
    throw new Error("Data ou horário da reserva inválido")
  }


  const dataAtual = DateTime.now().setZone("America/Sao_Paulo") // data de hoje

  if (dataReserva < dataAtual) {
    throw new Error("Data não pode ser menor que a data atual")
  }

  // Verificação se reserva está dentro dos 15 dias
  const dataLimite = dataAtual.plus({ days: maximoDiasFuturos }).endOf("day"); // data limite

  if (dataReserva > dataLimite) {
    throw new Error("A reserva só pode ser realizada com no máximo 15 dias de antecedência")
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
      conversorData(reservation.date) === createdReservations[i].data
    ) {
      throw new Error(`Há uma sobreposição de horário na sala ${createdReservations[i].sala}`);
    }
  }
}

function checkRoomID(roomID) {

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  // Verifica se o ID vem como string
  if (typeof roomID !== "string") {
    throw new Error("O ID da sala deve ser uma string");
  }

  if (!uuidRegex.test(roomID)) {
    throw new Error("O ID da sala deve possuir um formato UUID válido");
  }
}

function agendaSala(reservation, roomID) {

  const agendaHorariosDisponiveisArray = []

  for (let i = 0; i < agendaHorariosDisponiveis.length; i++) {
    // Foi guardado o ID de cada uma dentro da lista
    agendaHorariosDisponiveisArray.push(agendaHorariosDisponiveis[i].room_ID)
  }

  const roomIndexAvailableSchedule = agendaHorariosDisponiveisArray.indexOf(roomID)

  if (roomIndexAvailableSchedule === -1) {
    throw new Error("A sala não possui uma agenda disponível")
  }

  const agendaDoDia = agendaHorariosDisponiveis[roomIndexAvailableSchedule].schedule

  const datasDisponiveisDaSala = []

  for (let i = 0; i < agendaDoDia.length; i++) {
    // Coloco todas as datas lá dentro
    datasDisponiveisDaSala.push(agendaDoDia[i].Data)
  }

  const dateIndex = datasDisponiveisDaSala.indexOf(conversorData(reservation.date))

  // console.log(dateIndex)


  if (dateIndex === -1) {
    throw new Error("Não existe agenda disponível para esta data")
  }

  // console.log(agendaHorariosDisponiveis[roomIndexAvailableSchedule].schedule[0])
  const existingHoursRoom = agendaHorariosDisponiveis[roomIndexAvailableSchedule].schedule[dateIndex].HorariosDisponiveis

  if (!existingHoursRoom.includes(reservation.startReservation) || !existingHoursRoom.includes(reservation.endReservation)) {
    throw new Error("Horário não existe")
  }

  return existingHoursRoom;
}

function checkNumber(numberReceived) {
  if(typeof numberReceived !== "number") {
    throw new Error("O número precisa ser do tipo 'number'")
  }

  if(!Number.isInteger(numberReceived)) {
    throw new Error("O número precisa ser inteiro")
  }
}

// Validação de sala existente, capacidade e status da sala
function roomValidation(reservation) {
  const reservedRoomID = reservation.room_ID

  checkRoomID(reservedRoomID)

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

  checkNumber(reservation.peopleQuantity)
  
  if (reservation.peopleQuantity < 1) {
    throw new Error("O número de pessoas para reserva da sala deve ser maior que 0")
  }

  if (reservation.peopleQuantity > rooms[roomIndex].capacity) {
    throw new Error(`Não é possível realizar uma reserva para ${reservation.peopleQuantity} pessoas nesta sala. A sala só pode ser reservada para até no máximo ${rooms[roomIndex].capacity} pessoas`)
  }

  if (
    reservation.startReservation < rooms[roomIndex].openHour ||
    reservation.startReservation > rooms[roomIndex].closeHour ||
    reservation.endReservation < rooms[roomIndex].openHour ||
    reservation.endReservation > rooms[roomIndex].closeHour
  ) {
    throw new Error(
      `O horário de funcionamento da sala é das ${rooms[roomIndex].openHour} às ${rooms[roomIndex].closeHour}`
    )
  }

  agendaSala(reservation, reservedRoomID)
}

// Função que irá validar a reserva contendo todas as outras validações
export function validateReservation(reservation, createdReservations) {
  // const date = reservation.date
  dateCheck(reservation)

  isStartTimeAfterEndTime(reservation.startReservation, reservation.endReservation)

  reservationOverlap(reservation, createdReservations)

  roomValidation(reservation)

}