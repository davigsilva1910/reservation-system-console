import { agendaHorariosDisponiveis } from "./agenda.js"
import { rooms } from "./room.js";
import { validateReservation } from './validations.js'
import { statusQueBloqueiam } from "./config.js";

// Função para formatação de horário
export function formatHour(startHour, startMinute, startSecond) {
  return `${String(startHour).padStart(2, "0")}:` +
    `${String(startMinute).padStart(2, "0")}:` +
    `${String(startSecond).padStart(2, "0")}`;
}

// Conversor de data para 'DD/MM/AAAA'
export function conversorData(data) {
  const date = data

  const ano = date.slice(0, 4)
  const mes = date.slice(5, 7);
  const dia = date.slice(8, 10)
  const newDateFormat = `${dia}/${mes}/${ano}`

  return newDateFormat
}

// Função para pegar data e hora atual
export function dataEHoraAtual() {
  const agora = new Date();

  return {
    agora,
    dataAtual: agora.toLocaleDateString("pt-BR"),
    horaAtual: agora.toLocaleTimeString("pt-BR", {
      timeZone: "America/Sao_Paulo"
    })
  }
}

export function timeToSeconds(timeStr) {
  const [h, m, s = 0] = timeStr.split(":").map(Number);
  return h * 3600 + m * 60 + s;
}

function secondsToHMS(totalSeconds) {
  const sign = totalSeconds < 0 ? "-" : "";
  const abs = Math.abs(Math.floor(totalSeconds));
  const h = String(Math.floor(abs / 3600)).padStart(2, "0");
  const m = String(Math.floor((abs % 3600) / 60)).padStart(2, "0");
  const s = String(abs % 60).padStart(2, "0");
  return `${sign}${h}:${m}:${s}`;
}

function checkAgendaInterval(horarios, horaInicio, horaFim, expectedIntervalSeconds = 1800) {
  const horaInicioEmSegundos = timeToSeconds(horaInicio);
  const horaFimEmSegundos = timeToSeconds(horaFim);

  if (horaFimEmSegundos <= horaInicioEmSegundos) {
    throw new Error("O horário de fim deve ser maior que o horário de início.");
  }

  const duracaoTotal = horaFimEmSegundos - horaInicioEmSegundos
  if (duracaoTotal % expectedIntervalSeconds !== 0) {
    throw new Error("A duração da reserva deve ser múltipla do intervalo da grade.");
  }

  // duracaoTotal conta com a diferença de horários em segundos, 
  // ou seja, dividindo por intervalo esperado, encontramos o valor de blocos
  const qtdBlocos = duracaoTotal / expectedIntervalSeconds;
  const indiceInicio = horarios.indexOf(horaInicio);

  if (indiceInicio === -1) {
    throw new Error(`Horário de início (${horaInicio}) não encontrado na agenda.`);
  }

  // Caso a quantidade de blocos seja 1 (i = 0) ele olha apenas para horarios[indiceInicio]
  for (let i = 0; i < qtdBlocos; i++) {
    const slotAtual = horarios[indiceInicio + i];
    const esperadoEmSegundos = horaInicioEmSegundos + i * expectedIntervalSeconds;

    // Se não há slot na posição ou o horário pulou (ex.: 11:00 -> 12:30), há bloqueio/lacuna
    if (!slotAtual || timeToSeconds(slotAtual) !== esperadoEmSegundos) {
      throw new Error(
        `Horário indisponível entre ${horaInicio} e ${horaFim}: falta o bloco das ${secondsToHMS(esperadoEmSegundos)}.`
      );
    }
  }

  return true;
}


// bloqueioHorarioAgenda(reservation)
function bloqueioHorarioAgenda(reservation) {
  const agendaSala = agendaHorariosDisponiveis.find(
    agenda => agenda.room_ID === reservation.room_ID
  );

  if (!agendaSala) {
    console.warn(`Agenda não encontrada para a sala ${reservation.room_ID}`);
    return false;
  }


  const dataReserva = conversorData(reservation.date);

  const agendaData = agendaSala.schedule.find(
    schedule => schedule.Data === dataReserva
  );

  if (!agendaData) {
    console.warn(`Data ${dataReserva} não encontrada na agenda da sala.`);
    return false;
  }

  const horariosDisponiveisNaAgendaDoDia = agendaData.HorariosDisponiveis;

  checkAgendaInterval(horariosDisponiveisNaAgendaDoDia, reservation.startReservation, reservation.endReservation)


  const indiceHoraInicialDaReserva =
    horariosDisponiveisNaAgendaDoDia.indexOf(reservation.startReservation);

  const indiceHoraFinalDaReserva =
    horariosDisponiveisNaAgendaDoDia.indexOf(reservation.endReservation);


  if (
    indiceHoraInicialDaReserva === -1 ||
    indiceHoraFinalDaReserva === -1 ||
    indiceHoraFinalDaReserva <= indiceHoraInicialDaReserva
  ) {
    console.warn(
      `Não foi possível bloquear os horários da reserva ${reservation.ID}.`
    );
    return false;
  }

  horariosDisponiveisNaAgendaDoDia.splice(
    indiceHoraInicialDaReserva,
    indiceHoraFinalDaReserva - indiceHoraInicialDaReserva
  );

  return true;
}

export const reservasCriadas = []

export function createReservation(reservation) {
  validateReservation(reservation, reservasCriadas)

  const horarioBloqueado = bloqueioHorarioAgenda(reservation);

  if (!horarioBloqueado) {
    throw new Error("Não foi possível bloquear os horários da reserva.");
  }

  const salaEncontrada = rooms.find(
    room => room.ID === reservation.room_ID
  );

  // Array de retorno após criar reserva
  const novaReserva = {
    message: "Reserva criada com sucesso!",
    data: conversorData(reservation.date),
    inicio_reserva: reservation.startReservation,
    fim_reserva: reservation.endReservation,
    sala: salaEncontrada.number,
    id_sala: reservation.room_ID
  }

  reservasCriadas.push(novaReserva)

  return novaReserva;
}

export function carregarReservasExistentes(reservations) {

  for (const reservation of reservations) {

    // 1. Encontrar a sala da reserva
    const salaEncontrada = rooms.find(
      room => room.ID === reservation.room_ID
    );

    // 2. Verificar se a sala existe e está disponível
    if (!salaEncontrada) {
      console.warn(`Sala não encontrada para a reserva ${reservation.ID}`);
      continue;
    }

    if (salaEncontrada.status !== "AVAILABLE") {
      console.warn(`Reserva ${reservation.ID} ignorada: sala ${salaEncontrada.number} indisponível.`);
      continue;
    }

    // 3. Verificar se o status da reserva bloqueia horários
    if (!statusQueBloqueiam.includes(reservation.status)) {
      console.warn(`Reserva ${reservation.ID} ignorada: status ${reservation.status}.`);
      continue;
    }

    const horarioBloqueado = bloqueioHorarioAgenda(reservation);

    if (!horarioBloqueado) {
      console.warn(`Reserva ${reservation.ID} não pôde ser carregada.`);
      continue;
    }

    const novaReserva = {
      data: conversorData(reservation.date),
      inicio_reserva: reservation.startReservation,
      fim_reserva: reservation.endReservation,
      sala: salaEncontrada.number,
      id_sala: reservation.room_ID
    }


    reservasCriadas.push(novaReserva)

  }

  return reservasCriadas;
}

function validateRoom(room) {
  // ID
  if (typeof room.ID !== "string") {
    throw new Error("O ID da sala deve ser uma string");
  }

  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

  if (!uuidRegex.test(room.ID)) {
    throw new Error("O ID da sala deve possuir um formato UUID válido");
  }


  // HORÁRIOS
  if (typeof room.openHour !== "string" || typeof room.closeHour !== "string") {
    throw new Error("Os horários devem vir como string")
  }

  const timeRegex = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/;

  if (!timeRegex.test(room.openHour) || !timeRegex.test(room.closeHour)) {
    throw new Error("O formato do horário deve ser 'HH:mm:ss'")
  }

  // Verificação se horário de abertura é maior que o horário de fechamento da sala
  if (room.openHour >= room.closeHour) {
    throw new Error("O horário de abertura não pode ser igual ou maior que o horário de fechamento")
  }

  // Conversão de horário da sala para segundos e definição de tempo minimo de abertura
  const diffSeconds = timeToSeconds(room.closeHour) - timeToSeconds(room.openHour);
  const minDurationSeconds = timeToSeconds("04:00:00");

  // Verificação de tempo de funcionamento de sala
  if (diffSeconds < minDurationSeconds) {
    throw new Error("A sala funciona por menos de 4 horas");
  }

  // STATUS
  // Status de salas válidos
  const validStatus = ["AVAILABLE", "MAINTENANCE", "INACTIVE"]

  // Verificação de status de sala
  if (!validStatus.includes(room.status)) {
    throw new Error(`O status ${room.status} não é válido. Os status válidos são: AVAILABLE, MAINTENANCE e INACTIVE`)
  }


  // CAPACIDADE
  if (typeof room.capacity !== "number") {
    throw new Error("O valor da capacidade da sala deve ser do tipo número")
  }

  if (room.capacity < 1) {
    throw new Error("A sala não pode ter capacidade menor que 1")
  }

  if (!Number.isInteger(room.capacity)) {
    throw new Error("A capacidade deve ser um número inteiro")
  }

  if (!Number.isFinite(room.capacity)) {
    throw new Error("A capacidade da sala deve ser um número finito");
  }

  // NÚMERO DA SALA (number)
  if (typeof room.number !== "number") {
    throw new Error("O valor do número da sala deve ser do tipo número")
  }

  if (room.number < 1) {
    throw new Error("O número da sala não pode ser 0 ou negativo")
  }

  if (!Number.isInteger(room.number)) {
    throw new Error("O número da sala deve ser um número inteiro")
  }

  if (!Number.isFinite(room.number)) {
    throw new Error("O número da sala deve ser um número finito");
  }

  // ANDAR
  if (typeof room.floor !== "string") {
    throw new Error("O campo andar deve ser uma string")
  }

  const floorRegex = /^\d+$/

  if (!floorRegex.test(room.floor)) {
    throw new Error("O campo andar deve conter apenas números")
  }
}

function checkRequiredRoomFields(room) {
  // ID
  if (typeof room.ID !== "string" || room.ID.trim() === "") {
    throw new Error("O ID da sala é obrigatório");
  }

  // Number
  if (typeof room.number !== "number" || room.number === "") {
    throw new Error("O número da sala é obrigatório");
  }

  // Andar
  if (typeof room.floor !== "string" || room.floor.trim() === "") {
    throw new Error("O andar da sala é obrigatório");
  }

  // Capacidade
  if (typeof room.capacity !== "number" || room.capacity === "") {
    throw new Error("A capacidade da sala é obrigatório");
  }

  // Horário de abertura
  if (typeof room.openHour !== "string" || room.openHour.trim() === "") {
    throw new Error("O horário de abertura da sala é obrigatório");
  }

  // Horário de fechamento
  if (typeof room.closeHour !== "string" || room.closeHour.trim() === "") {
    throw new Error("O horário de fechamento da sala é obrigatório");
  }

  // Status
  if (typeof room.status !== "string" || room.status.trim() === "") {
    throw new Error("O status da sala é obrigatório");
  }
}

export function initializeRooms(rooms) {
  if (!Array.isArray(rooms)) {
    throw new Error("As salas devem estar dentro de um array")
  }

  // Verifica se há salas cadastradas
  if (rooms.length < 1) {
    throw new Error("Não há salas disponiveis")
  }

  // Validações de valor de capacidade, horário de abertura e fechamento, status
  for (const room of rooms) {
    if (typeof room !== "object" || room === null || Array.isArray(room)) {
      throw new Error("Cada sala deve ser um objeto válido");
    }

    checkRequiredRoomFields(room)
    validateRoom(room);
  }

  // Verifica se possui ID duplicado e se o número da sala já existe em outro ID
  for (let i = 0; i < rooms.length - 1; i++) {
    const firstRoomID = rooms[i].ID
    const firstNumberRoom = rooms[i].number
    for (let j = i + 1; j < rooms.length; j++) {
      if (rooms[j].ID === firstRoomID) {
        throw new Error(`A sala ${rooms[j].number} já possui o ID cadastrado anteriormente em outra sala`)
      }

      if (rooms[j].number === firstNumberRoom) {
        throw new Error(`O número da sala já existe em outro ID`)
      }
    }
  }


  return rooms;

} 