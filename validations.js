import { conversorData, dataEHoraAtual } from "./utils.js";

const reservation = {
    ID: "99999999-9999-9999-9999-999999999991",
    createdAt: "2026-12-06T12:42:49.573Z",
    createdBy: "anonymous",
    modifiedAt: "2026-12-06T12:42:49.573Z",
    modifiedBy: "anonymous",
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    userResponsible_ID: "11111111-1111-1111-1111-111111111111",
    startReservation: "09:00:00",
    endReservation: "10:00:00",
    reason: "Daily Team Meeting",
    date: "2026-12-06",
    peopleQuantity: 4,
    status: "CONFIRMED"
}

// const hoje = new Date();
// const dataAtual = new Date().toLocaleDateString('pt-BR');

// const {agora: hoje, dataAtual} = dataEHoraAtual()

// function validateDate(date) {
//     if(conversorData(date) < dataAtual) {
//         console.log("Data não pode ser menor que a data atual")
//     }
// }

const { agora: hoje, dataAtual } = dataEHoraAtual();

function validateDate(date) {
  const dataReserva = new Date(date);

  const dataAtual = new Date(hoje);
  dataAtual.setHours(0, 0, 0, 0);

  if (dataReserva < dataAtual) {
    console.log("Data não pode ser menor que a data atual");
  }
}

validateDate(reservation.date);
