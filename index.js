import { agendaHorariosDisponiveis } from "./agenda.js"
import { conversorData } from "./utils.js";
import { validateReservation } from './validations.js'
import { createdReservations } from "./reservations.js"
import readline from "node:readline";
import {rooms} from "./room.js"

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
    createdReservations.push(reserva)
    reservasConfirmadas.push(resultado)
    console.log(`${resultado.message} (${resultado.dataReserva} ${resultado.inicioReserva}-${resultado.fimReserva})`)
  } catch (erro) {
    console.log(`Reserva ${reserva.ID} recusada: ${erro.message}`)
  }
}
function listarSalasDisponiveis() {
    const salasDisponiveis = rooms.filter(sala => sala.status === "AVAILABLE")
    console.log("\n===== SALAS DISPONÍVEIS =====");

    for(const sala of salasDisponiveis) {
        console.log(`Sala ${sala.number} | Andar: ${sala.floor} | Capacidade: ${sala.capacity} pessoas | Horário ${sala.openHour} - ${sala.closeHour}`);
    }
}
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function exibirMenu() {
    console.log("\n===== SISTEMA DE RESERVAS =====");
    console.log("1 - Consultar salas");
    console.log("2 - Criar reserva")
    console.log("3 - Consultar minhas reservas")
    console.log("4 - Sair")

    rl.question("\nEscolha uma opção: ", (opcao) => {
    switch(opcao) {
        case "1" :
        listarSalasDisponiveis()
        break;

        case "2" :
        console.log("Criar reserva em desenvolvimento.")
        exibirMenu()
        break;

        case "3":
        console.log("Consulta de reservas em desenvolvimento.")
        exibirMenu()
        break;

        case "4" :
        console.log("Encerrando o sistema.")
        rl.close()
        break;

        default:
        console.log("Opção inválida, tente novamente.")
        exibirMenu()
        break;
    }
    });
}
exibirMenu()







