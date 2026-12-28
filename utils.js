import { agendaHorariosDisponiveis } from "./agenda.js"
import { rooms } from "./room.js";
import { validateReservation } from './validations.js'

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
    const statusQueBloqueiam = ["CONFIRMED", "PENDING"];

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