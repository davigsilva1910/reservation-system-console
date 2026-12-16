import { agendaHorariosDisponiveis } from "./agenda.js"
import { conversorData } from "./utils.js";
import { validateReservation } from './validations.js'
import { DateTime } from "luxon";

function diasAPartirDeHoje(dias) {
  return DateTime.now()
    .setZone("America/Sao_Paulo")
    .plus({ days: dias })
    .toISODate()
}

const reservations = [
  {
    ID: "99999999-9999-9999-9999-999999999993",
    createdAt: "2026-12-10T13:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-10T13:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    userResponsible_ID: "33333333-3333-3333-3333-333333333333",
    startReservation: "13:30:00",
    endReservation: "15:00:00",
    reason: "Client Presentation",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 8,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999994",
    createdAt: "2026-12-11T08:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-11T08:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "44444444-4444-4444-4444-444444444444",
    startReservation: "08:00:00",
    endReservation: "09:30:00",
    reason: "Daily Standup",
    date: diasAPartirDeHoje(2),
    peopleQuantity: 5,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999995",
    createdAt: "2026-12-11T14:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-11T14:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "cccccccc-cccc-cccc-cccc-cccccccccccc",
    userResponsible_ID: "55555555-5555-5555-5555-555555555555",
    startReservation: "09:00:00",
    endReservation: "11:00:00",
    reason: "Architecture Review",
    date: diasAPartirDeHoje(2),
    peopleQuantity: 12,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999996",
    createdAt: "2026-12-12T09:15:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-12T09:15:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "dddddddd-dddd-dddd-dddd-dddddddddddd",
    userResponsible_ID: "66666666-6666-6666-6666-666666666666",
    startReservation: "19:00:00",
    endReservation: "21:00:00",
    reason: "Training Session",
    date: diasAPartirDeHoje(3),
    peopleQuantity: 15,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999997",
    createdAt: "2026-12-13T10:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-13T10:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee",
    userResponsible_ID: "77777777-7777-7777-7777-777777777777",
    startReservation: "14:00:00",
    endReservation: "15:30:00",
    reason: "Project Kickoff",
    date: diasAPartirDeHoje(4),
    peopleQuantity: 10,
    status: "CONFIRMED"
  }
];

function bloquearHorariosNaAgenda(reserva) {
  // acha a agenda da sala
  const agendaDaSala = agendaHorariosDisponiveis.find((agenda) => agenda.room_ID === reserva.room_ID)
  if (agendaDaSala === undefined) {
    throw new Error("Sala não disponível")
  }
  // acha o dia da reserva na agenda da sala
  const diaNaAgenda = agendaDaSala.schedule.find((dia) => dia.Data === conversorData(reserva.date))
  if (diaNaAgenda === undefined) {
    throw new Error("Data fora do período disponível para reserva")
  }
  // remove da agenda os horários ocupados pela reserva
  diaNaAgenda.HorariosDisponiveis = diaNaAgenda.HorariosDisponiveis.filter(
    (horario) => horario < reserva.startReservation || horario >= reserva.endReservation
  )
}

const reservasConfirmadas = []

function tentarCriarReserva(reserva) {
  try {
    const resultado = validateReservation(reserva)
    bloquearHorariosNaAgenda(reserva)
    reservasConfirmadas.push(resultado)
    console.log(`${resultado.message} (${resultado.dataReserva} ${resultado.inicioReserva}-${resultado.fimReserva})`)
  } catch (erro) {
    console.log(`Reserva ${reserva.ID} recusada: ${erro.message}`)
  }
}
for (const reserva of reservations) {
  tentarCriarReserva(reserva)

}
console.log(reservasConfirmadas)
const sala101 = agendaHorariosDisponiveis.find((a) => a.roomNumber === 101)
console.log(sala101.schedule[2])
const sala202 = agendaHorariosDisponiveis.find((b) => b.roomNumber === 202)
console.log(sala202.schedule[3])


