import {DateTime} from "luxon";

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

  {
    ID: "teste-A",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    startReservation: "09:00:00",
    endReservation: "10:00:00",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE B: Reserva com sobreposição
  {
    ID: "teste-B",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    startReservation: "09:30:00",
    endReservation: "10:30:00",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 1: Mesma sala, mesma data, horários sobrepostos
  // Esperado: RECUSADA
  {
    ID: "teste-001",
    room_ID: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    startReservation: "10:30:00",
    endReservation: "12:00:00",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 2: Sala diferente, mesma data, horários sobrepostos
  // Esperado: PERMITIDA
  {
    ID: "teste-002",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    startReservation: "10:30:00",
    endReservation: "12:00:00",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 3: Mesma sala, data diferente, horários sobrepostos
  // Esperado: PERMITIDA
  {
    ID: "teste-003",
    room_ID: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    startReservation: "10:30:00",
    endReservation: "12:00:00",
    date: diasAPartirDeHoje(2),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },

  // TESTE 4: Mesma sala, mesma data, horários sem sobreposição
  // Esperado: PERMITIDA
  {
    ID: "teste-004",
    room_ID: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    startReservation: "11:30:00",
    endReservation: "13:00:00",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 4,
    status: "CONFIRMED"
  }
];