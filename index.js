import { agendaHorariosDisponiveis } from "./agenda.js"
import { createReservation } from "./utils.js";
import { validateReservation } from './validations.js'
import { reservations } from "./reservationsMock.js";
import { rooms } from "./room.js";

export const reservasCriadas = []; // Array de reservas criadas

for(let i = 0; i < reservations.length; i++) {
  createReservation(reservations[i])
}

console.log(reservasCriadas)