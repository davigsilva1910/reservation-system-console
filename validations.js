import { conversorData, dataEHoraAtual } from "./utils.js";
import { DateTime } from "luxon";

const reservation = {
  ID: "99999999-9999-9999-9999-999999999991",
  createdAt: "2026-12-09T12:42:49.573Z",
  createdBy: "anonymous",
  modifiedAt: "2026-12-09T12:42:49.573Z",
  modifiedBy: "anonymous",
  room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  userResponsible_ID: "11111111-1111-1111-1111-111111111111",
  startReservation: "14:00:00",
  endReservation: "15:00:00",
  reason: "Daily Team Meeting",
  date: "2026-12-09",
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

function validateReservation(date) {
  const dataReserva = DateTime.fromISO(
    `${reservation.date}T${reservation.startReservation}`,
    { zone: "America/Sao_Paulo" }
  );

  // const [hora, minuto, segundo] = date.startReservation.split(":").map(Number);

  // dataReserva.setHours(hora, minuto, segundo);

  console.log("A data da reserva é " + dataReserva)

  const dataAtual = DateTime.now().setZone("America/Sao_Paulo") // data de hoje
  console.log("A data atual é " + dataAtual)

  if (dataReserva < dataAtual) {
    console.log("Data não pode ser menor que a data atual");
    return
  }
}

validateReservation(reservation);