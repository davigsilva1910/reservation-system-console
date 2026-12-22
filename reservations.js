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
  // TESTE 1: Horários válidos (30 minutos)
  // Esperado: APROVADA
  {
    ID: "teste-intervalo-001",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "09:00:00",
    endReservation: "09:30:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 2: Horários válidos (1 hora)
  // Esperado: APROVADA
  {
    ID: "teste-intervalo-002",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "10:00:00",
    endReservation: "11:00:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 3: Minutos inválidos no início
  // Esperado: RECUSADA
  {
    ID: "teste-intervalo-003",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "09:15:00",
    endReservation: "10:00:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 4: Minutos inválidos no término
  // Esperado: RECUSADA
  {
    ID: "teste-intervalo-004",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "11:00:00",
    endReservation: "11:45:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 5: Segundos inválidos no início
  // Esperado: RECUSADA
  {
    ID: "teste-intervalo-005",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "12:00:15",
    endReservation: "13:00:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 6: Segundos inválidos no término
  // Esperado: RECUSADA
  {
    ID: "teste-intervalo-006",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "13:00:00",
    endReservation: "14:00:30",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 7: Horários válidos (1h30)
  // Esperado: APROVADA
  {
    ID: "teste-intervalo-007",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "14:30:00",
    endReservation: "16:00:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  }
];