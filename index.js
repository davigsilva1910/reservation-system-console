import { agendaHorariosDisponiveis } from "./agenda.js"
import { conversorData } from "./utils.js";
import { validateReservation } from './validations.js'
import { reservations } from "./reservationsMock.js";
import { rooms } from "./room.js";

const reservasCriadas = []; // Array de reservas criadas

// Função para criar reservas
function createReservation(reservation) {

  validateReservation(reservation, reservasCriadas)

  let horariosDisponiveisNaAgendaDoDia = null

  // Loop para tirar horários reservados da agenda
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

  const salaEncontrada = rooms.find(
    room => room.ID === reservation.room_ID
  );

  // Array de retorno após criar reserva
  return {
    message: "Reserva criada com sucesso!",
    data: conversorData(reservation.date),
    inicio_reserva: reservation.startReservation,
    fim_reserva: reservation.endReservation,
    sala: salaEncontrada.number,
    id_sala: reservation.room_ID
  }
}

// Simulação de reserva criada
const reserva1 = createReservation(reservations[0])

reservasCriadas.push(reserva1)
const reserva2 = createReservation(reservations[1])
reservasCriadas.push(reserva2)

console.log(reservasCriadas)
