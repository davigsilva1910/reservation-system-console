import { agendaHorariosDisponiveis } from "./agenda.js"

const reservations = [
  {
    ID: "99999999-9999-9999-9999-999999999991",
    createdAt: "2026-12-08T12:42:49.573Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-08T12:42:49.573Z",
    modifiedBy: "anonymous",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    startReservation: "09:00:00",
    endReservation: "10:00:00",
    reason: "Daily Team Meeting",
    date: "2026-12-08",
    peopleQuantity: 4,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999992",
    createdAt: "2026-12-08T12:45:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-08T12:45:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "22222222-2222-2222-2222-222222222222",
    startReservation: "10:30:00",
    endReservation: "12:00:00",
    reason: "Sprint Planning",
    date: "2026-12-08",
    peopleQuantity: 6,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999993",
    createdAt: "2026-12-08T13:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-08T13:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    userResponsible_ID: "33333333-3333-3333-3333-333333333333",
    startReservation: "13:30:00",
    endReservation: "15:00:00",
    reason: "Client Presentation",
    date: "2026-12-08",
    peopleQuantity: 8,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999994",
    createdAt: "2026-12-09T08:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-09T08:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "44444444-4444-4444-4444-444444444444",
    startReservation: "08:00:00",
    endReservation: "09:30:00",
    reason: "Daily Standup",
    date: "2026-12-09",
    peopleQuantity: 5,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999995",
    createdAt: "2026-12-09T14:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-09T14:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "cccccccc-cccc-cccc-cccc-cccccccccccc",
    userResponsible_ID: "55555555-5555-5555-5555-555555555555",
    startReservation: "16:00:00",
    endReservation: "18:00:00",
    reason: "Architecture Review",
    date: "2026-12-09",
    peopleQuantity: 12,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999996",
    createdAt: "2026-12-10T09:15:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-10T09:15:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "dddddddd-dddd-dddd-dddd-dddddddddddd",
    userResponsible_ID: "66666666-6666-6666-6666-666666666666",
    startReservation: "19:00:00",
    endReservation: "21:00:00",
    reason: "Training Session",
    date: "2026-12-10",
    peopleQuantity: 15,
    status: "CONFIRMED"
  },
  {
    ID: "99999999-9999-9999-9999-999999999997",
    createdAt: "2026-12-11T10:00:00.000Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-11T10:00:00.000Z",
    modifiedBy: "anonymous",
    room_ID: "eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee",
    userResponsible_ID: "77777777-7777-7777-7777-777777777777",
    startReservation: "14:00:00",
    endReservation: "15:30:00",
    reason: "Project Kickoff",
    date: "2026-12-11",
    peopleQuantity: 10,
    status: "CONFIRMED"
  }
];

function conversorData(data) {
  const date = data.date

  const ano = date.slice(0, 4)
  const mes = date.slice(5, 7);
  const dia = date.slice(8, 10)
  const newDateFormat = `${dia}/${mes}/${ano}`
  
  return newDateFormat
}

for(let i = 0; i < reservations.length; i++) {
  for(let j = 0; j < agendaHorariosDisponiveis.length; j++) {
    if(agendaHorariosDisponiveis[j].Data === conversorData(reservations[i])) {
      const horariosDisponiveisNaAgendaDoDia = agendaHorariosDisponiveis[j].HorariosDisponiveis
      const indiceHoraInicialDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservations[i].startReservation);
      const indiceHoraFinalDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservations[i].endReservation);
      // console.log(`A data ${reservations[i].date} está presente na agenda: ${agendaHorariosDisponiveis[j].Data}. O indice do inicio da reserva é ${indiceHoraInicialDaReserva} e o indice do final da reserva é ${indiceHoraFinalDaReserva}`)
      
      horariosDisponiveisNaAgendaDoDia.splice(indiceHoraInicialDaReserva, indiceHoraFinalDaReserva - indiceHoraInicialDaReserva)
    }
  }
}


// for (let i = 0; i < agendaHorariosDisponiveis.length; i++) {
//   if (agendaHorariosDisponiveis[i].Data === conversorData(reservation1)) {
//     // console.log(`O indice ${i} tem a mesma data da agenda`)
//     const horariosDisponiveisNaAgendaDoDia = agendaHorariosDisponiveis[i].HorariosDisponiveis

//     const indiceHoraInicialDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservation1.startReservation);
//     const indiceHoraFinalDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservation1.endReservation);


//   }
// }

console.log(agendaHorariosDisponiveis)