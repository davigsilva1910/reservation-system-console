import { createReservation, reservasCriadas, carregarReservasExistentes, initializeRooms } from "./utils.js";
import { reservations } from "./reservationsMock.js";
import { initializeAgenda } from "./agenda.js";
import { rooms } from "./room.js";
import { DateTime } from "luxon";

// Valida as salas
const salasValidadas = initializeRooms(rooms);

// Inicializa as agendas
const agendas = initializeAgenda(salasValidadas); // Criar uma mensagem de erro para quando não estiver sendo chamada

console.log(agendas[2].schedule[6])


// Carrega mock de reservas já existentes
carregarReservasExistentes(reservations);

console.log(reservasCriadas)
console.log("Quantidade de reservas criadas: " + reservasCriadas.length )
console.log("============================================================")
console.log("============================================================")
console.log("============================================================")
console.log("============================================================")
console.log("============================================================")
console.log("============================================================")
console.log("============================================================")

const dataReserva = DateTime.now()
.setZone("America/Sao_Paulo")
.plus({ days: 6 })
.toISODate();

// Exemplos de novas reservas
const exemplosReservas = [
  {
    room_ID: "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
    date: dataReserva,
    startReservation: "09:00:00",
    endReservation: "10:00:00",
    peopleQuantity: 5
  },
  {
    room_ID: "bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb",
    date: dataReserva,
    startReservation: "10:00:00",
    endReservation: "11:30:00",
    peopleQuantity: 8
  },
  {
    room_ID: "cccccccc-cccc-cccc-cccc-cccccccccccc",
    date: dataReserva,
    startReservation: "14:00:00",
    endReservation: "15:00:00",
    peopleQuantity: 12
  }
];

// Loop para cadastro de todas as reservas
for (const reserva of exemplosReservas) {
  try {
    const resultado = createReservation(reserva);
    console.log(resultado);
  } catch (error) {
    console.error(`Erro ao criar reserva: ${error.message}`);
  }
}

// Exibe todas as reservas criadas
console.log("Reservas registradas:", reservasCriadas);

console.log("Quantidade de reservas criadas: " + reservasCriadas.length )

console.log(agendas[2].schedule[6])
