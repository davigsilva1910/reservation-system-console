import { agendaHorariosDisponiveis } from "./agenda.js"
import { conversorData } from "./utils.js";
import { validateReservation } from './validations.js'
import { DateTime } from "luxon";
import { reservations} from "./reservations.js"

function bloquearHorariosNaAgenda(reserva) {
  // acha a agenda da sala
  const agendaDaSala = agendaHorariosDisponiveis.find((agenda) => agenda.room_ID === reserva.room_ID)
  if (agendaDaSala === undefined) {
    throw new Error("Sala não disponível")
  }
  // acha o dia da reserva na agenda da sala
  const diaNaAgenda = agendaDaSala.schedule.find((dia) => dia.Data === conversorData(reserva.date))
  if (diaNaAgenda === undefined) {
    throw new Error("Data fora do período disponível para reserva")
  }
  // remove da agenda os horários ocupados pela reserva
  diaNaAgenda.HorariosDisponiveis = diaNaAgenda.HorariosDisponiveis.filter(
    (horario) => horario < reserva.startReservation || horario >= reserva.endReservation
  )
}

const reservasConfirmadas = []

function tentarCriarReserva(reserva) {
  try {
    const resultado = validateReservation(reserva)
    bloquearHorariosNaAgenda(reserva)
    reservasConfirmadas.push(resultado)
    console.log(`${resultado.message} (${resultado.dataReserva} ${resultado.inicioReserva}-${resultado.fimReserva})`)
  } catch (erro) {
    console.log(`Reserva ${reserva.ID} recusada: ${erro.message}`)
  }
}
for (const reserva of reservations) {
  tentarCriarReserva(reserva)

}
console.log(reservasConfirmadas)
const sala101 = agendaHorariosDisponiveis.find((a) => a.roomNumber === 101)
console.log(sala101.schedule[2])
const sala202 = agendaHorariosDisponiveis.find((b) => b.roomNumber === 202)
console.log(sala202.schedule[3])


