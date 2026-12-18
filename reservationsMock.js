import { DateTime } from "luxon";

// Gera dias de reserva automático
function diasAPartirDeHoje(dias) {
  return DateTime.now()
    .setZone("America/Sao_Paulo")
    .plus({ days: dias })
    .toISODate()
}

const reservations = [
  // Dia 1
  {
    ID: "99999999-9999-9999-9999-999999999910",
    createdAt: "2026-12-14T08:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T08:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "88888888-8888-8888-8888-888888888910",
    startReservation: "11:00:00",
    endReservation: "12:30:00",
    reason: "Daily Planning",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 7,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999911",
    createdAt: "2026-12-14T08:15:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T08:15:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "cccccccc-cccc-cccc-cccc-cccccccccccc",
    userResponsible_ID: "88888888-8888-8888-8888-888888888911",
    startReservation: "11:00:00",
    endReservation: "12:30:00",
    reason: "Design Workshop",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 12,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999912",
    createdAt: "2026-12-14T08:30:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T08:30:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "dddddddd-dddd-dddd-dddd-dddddddddddd",
    userResponsible_ID: "88888888-8888-8888-8888-888888888912",
    startReservation: "15:00:00",
    endReservation: "17:00:00",
    reason: "Project Review",
    date: diasAPartirDeHoje(1),
    peopleQuantity: 18,
    status: "CONFIRMED"
  },

  // Dia 2
  {
    ID: "99999999-9999-9999-9999-999999999913",
    createdAt: "2026-12-14T09:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T09:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    userResponsible_ID: "88888888-8888-8888-8888-888888888913",
    startReservation: "08:00:00",
    endReservation: "09:30:00",
    reason: "Team Standup",
    date: diasAPartirDeHoje(2),
    peopleQuantity: 8,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999914",
    createdAt: "2026-12-14T09:15:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T09:15:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee",
    userResponsible_ID: "88888888-8888-8888-8888-888888888914",
    startReservation: "10:00:00",
    endReservation: "11:30:00",
    reason: "Marketing Sync",
    date: diasAPartirDeHoje(2),
    peopleQuantity: 10,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999915",
    createdAt: "2026-12-14T09:30:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T09:30:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "11111111-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "88888888-8888-8888-8888-888888888915",
    startReservation: "18:00:00",
    endReservation: "20:00:00",
    reason: "Quarterly Review",
    date: diasAPartirDeHoje(2),
    peopleQuantity: 20,
    status: "CONFIRMED"
  },

  // Dia 3
  {
    ID: "99999999-9999-9999-9999-999999999916",
    createdAt: "2026-12-14T10:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T10:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "88888888-8888-8888-8888-888888888916",
    startReservation: "10:30:00",
    endReservation: "12:00:00",
    reason: "Budget Meeting",
    date: diasAPartirDeHoje(3),
    peopleQuantity: 6,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999917",
    createdAt: "2026-12-14T10:15:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T10:15:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "cccccccc-cccc-cccc-cccc-cccccccccccc",
    userResponsible_ID: "88888888-8888-8888-8888-888888888917",
    startReservation: "14:00:00",
    endReservation: "16:00:00",
    reason: "Architecture Review",
    date: diasAPartirDeHoje(3),
    peopleQuantity: 15,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999918",
    createdAt: "2026-12-14T10:30:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T10:30:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "33333333-cccc-cccc-cccc-cccccccccccc",
    userResponsible_ID: "88888888-8888-8888-8888-888888888918",
    startReservation: "19:00:00",
    endReservation: "21:00:00",
    reason: "All Hands Meeting",
    date: diasAPartirDeHoje(3),
    peopleQuantity: 25,
    status: "CONFIRMED"
  },

  // Dia 4
  {
    ID: "99999999-9999-9999-9999-999999999919",
    createdAt: "2026-12-14T11:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T11:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "dddddddd-dddd-dddd-dddd-dddddddddddd",
    userResponsible_ID: "88888888-8888-8888-8888-888888888919",
    startReservation: "08:00:00",
    endReservation: "10:00:00",
    reason: "Training Session",
    date: diasAPartirDeHoje(4),
    peopleQuantity: 20,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999920",
    createdAt: "2026-12-14T11:15:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T11:15:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee",
    userResponsible_ID: "88888888-8888-8888-8888-888888888920",
    startReservation: "13:00:00",
    endReservation: "14:30:00",
    reason: "Customer Interview",
    date: diasAPartirDeHoje(4),
    peopleQuantity: 4,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999921",
    createdAt: "2026-12-14T11:30:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T11:30:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    userResponsible_ID: "88888888-8888-8888-8888-888888888921",
    startReservation: "16:00:00",
    endReservation: "18:00:00",
    reason: "Team Retrospective",
    date: diasAPartirDeHoje(4),
    peopleQuantity: 9,
    status: "CONFIRMED"
  },

  // Dia 5
  {
    ID: "99999999-9999-9999-9999-999999999922",
    createdAt: "2026-12-14T12:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T12:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "88888888-8888-8888-8888-888888888922",
    startReservation: "14:00:00",
    endReservation: "15:30:00",
    reason: "Product Demo",
    date: diasAPartirDeHoje(5),
    peopleQuantity: 5,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999923",
    createdAt: "2026-12-14T12:15:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T12:15:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "cccccccc-cccc-cccc-cccc-cccccccccccc",
    userResponsible_ID: "88888888-8888-8888-8888-888888888923",
    startReservation: "17:00:00",
    endReservation: "19:00:00",
    reason: "Planning Workshop",
    date: diasAPartirDeHoje(5),
    peopleQuantity: 13,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999924",
    createdAt: "2026-12-14T12:30:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-14T12:30:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "11111111-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "88888888-8888-8888-8888-888888888924",
    startReservation: "08:00:00",
    endReservation: "10:00:00",
    reason: "Strategy Meeting",
    date: diasAPartirDeHoje(5),
    peopleQuantity: 22,
    status: "CONFIRMED"
  }
];

export {reservations}