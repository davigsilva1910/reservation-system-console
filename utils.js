import { agendaHorariosDisponiveis } from "./agenda.js"
import { rooms } from "./room.js";
import { validateReservation } from './validations.js'
import { reservasCriadas } from "./index.js";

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

export function createReservation(reservation) {

  validateReservation(reservation, reservasCriadas)

  let horariosDisponiveisNaAgendaDoDia = null

  // Loop para tirar horários reservados da agenda
  for (let i = 0; i < agendaHorariosDisponiveis.length; i++) {
    if (reservation.room_ID === agendaHorariosDisponiveis[i].room_ID) {
      for (let j = 0; j < agendaHorariosDisponiveis[i].schedule.length; j++) {
        if (conversorData(reservation.date) === agendaHorariosDisponiveis[i].schedule[j].Data) {
          horariosDisponiveisNaAgendaDoDia = agendaHorariosDisponiveis[i].schedule[j].HorariosDisponiveis
          const indiceHoraInicialDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservation.startReservation)
          const indiceHoraFinalDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservation.endReservation);

          horariosDisponiveisNaAgendaDoDia.splice(indiceHoraInicialDaReserva, indiceHoraFinalDaReserva - indiceHoraInicialDaReserva)
        }
      }
    }
  }

  const salaEncontrada = rooms.find(
    room => room.ID === reservation.room_ID
  );

  // Array de retorno após criar reserva
  return {
    message: "Reserva criada com sucesso!",
    data: conversorData(reservation.date),
    inicio_reserva: reservation.startReservation,
    fim_reserva: reservation.endReservation,
    sala: salaEncontrada.number,
    id_sala: reservation.room_ID
  }
}
