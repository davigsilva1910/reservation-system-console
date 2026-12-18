import {DateTime} from "luxon";
import { agendaHorariosDisponiveis } from "./agenda.js"

function diasAPartirDeHoje(dias) {
  return DateTime.now()
    .setZone("America/Sao_Paulo")
    .plus({ days: dias })
    .toISODate()
}

export const createdReservations = [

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
    date: diasAPartirDeHoje(1),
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
    date: diasAPartirDeHoje(2),
    peopleQuantity: 9,
    status: "CONFIRMED"
  }
]

export const reservations = [
  // TESTE 1: Reserva para amanhã
  // Esperado: APROVADA
  {
    ID: "teste-data-001",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    startReservation: "09:00:00",
    endReservation: "10:00:00",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 2: Reserva para daqui a 14 dias
  // Esperado: APROVADA
  {
    ID: "teste-data-002",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    startReservation: "10:00:00",
    endReservation: "11:00:00",
    date: diasAPartirDeHoje(14),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 3: Reserva exatamente no limite de 15 dias
  // Esperado: APROVADA
  {
    ID: "teste-data-003",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    startReservation: "11:00:00",
    endReservation: "12:00:00",
    date: diasAPartirDeHoje(15),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 4: Reserva ultrapassando o limite de 15 dias
  // Esperado: RECUSADA
  {
    ID: "teste-data-004",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    startReservation: "13:00:00",
    endReservation: "14:00:00",
    date: diasAPartirDeHoje(16),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 5: Data inválida
  // Esperado: RECUSADA
  {
    ID: "teste-data-005",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    startReservation: "14:00:00",
    endReservation: "15:00:00",
    date: "2026-15-40",
    peopleQuantity: 4,
    status: "CONFIRMED"
  }
];