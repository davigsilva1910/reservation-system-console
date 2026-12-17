import { agendaHorariosDisponiveis } from "./agenda.js"
import { conversorData } from "./utils.js";
import { validateReservation } from './validations.js'
import { reservations } from "./reservationsMock.js";

function createReservation(reservation) {

  validateReservation(reservation)

  let horariosDisponiveisNaAgendaDoDia = null

  for (let i = 0; i < agendaHorariosDisponiveis.length; i++) {
    if (reservation.room_ID === agendaHorariosDisponiveis[i].room_ID) {
      for (let j = 0; j < agendaHorariosDisponiveis[i].schedule.length; j++) {
        if (conversorData(reservation.date) === agendaHorariosDisponiveis[i].schedule[j].Data) {
          horariosDisponiveisNaAgendaDoDia = agendaHorariosDisponiveis[i].schedule[j].HorariosDisponiveis
          const indiceHoraInicialDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservation.startReservation)
          const indiceHoraFinalDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservation.endReservation);

          horariosDisponiveisNaAgendaDoDia.splice(indiceHoraInicialDaReserva, indiceHoraFinalDaReserva - indiceHoraInicialDaReserva)
        }

      }
    }
  }
}


console.log("Antes da criação da reserva")
console.log(agendaHorariosDisponiveis[2].schedule[1])

createReservation(reservations[1])

console.log("Depois de criar a reserva")
console.log(agendaHorariosDisponiveis[2].schedule[1])
