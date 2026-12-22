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
  // TESTE 1: Data no formato incorreto
  // Esperado: RECUSADA
  {
    ID: "teste-formato-001",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: "23/12/2026",
    startReservation: "09:00:00",
    endReservation: "10:00:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 2: Data inexistente
  // Esperado: RECUSADA
  {
    ID: "teste-formato-002",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: "2026-15-40",
    startReservation: "10:00:00",
    endReservation: "11:00:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 3: Horário inicial sem zero à esquerda
  // Esperado: RECUSADA
  {
    ID: "teste-formato-003",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "9:00:00",
    endReservation: "10:00:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 4: Hora inicial inválida
  // Esperado: RECUSADA
  {
    ID: "teste-formato-004",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "25:00:00",
    endReservation: "26:00:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 5: Minutos inválidos no horário final
  // Esperado: RECUSADA
  {
    ID: "teste-formato-005",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "10:00:00",
    endReservation: "10:75:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 6: Data e horários válidos
  // Esperado: APROVADA
  {
    ID: "teste-formato-006",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    reason: "Team Meeting",
    date: diasAPartirDeHoje(1),
    startReservation: "14:00:00",
    endReservation: "15:00:00",
    peopleQuantity: 4,
    status: "CONFIRMED"
  }
];