import { DateTime } from "luxon";
import {createdReservations} from "./reservations.js"
import {rooms} from "./room.js"
import { conversorData, intervaloMinimoEmMinutos } from "./utils.js";

function isStartTimeAfterEndTime(start, end) {
  if (start >= end) {
    throw new Error("Horário de inicio da reserva não pode ser maior que o horário final da reserva")
  }
}

function dateCheck(reserva) {
  const dataReserva = DateTime.fromISO(
    `${reserva.date}T${reserva.startReservation}`,
    { zone: "America/Sao_Paulo" }
  );
  if (!dataReserva.isValid) {
    throw new Error ("Data ou horário da reserva inválido")
  }
  const dataAtual = DateTime.now().setZone("America/Sao_Paulo") // data de hoje
  const dataLimite = dataAtual.plus({ days: 15 }).endOf("day"); // data limite
  if (dataReserva < dataAtual) {
    throw new Error("Data não pode ser menor que a data atual")
  }
  if (dataReserva > dataLimite) {
    throw new Error("A reserva só pode ser realizada com no máximo 15 dias de antecedência")
  }
}

function reservationOverlap(reserva) {
  
  for (let i = 0; i < createdReservations.length; i++) {
    const horaInicioReservaConfirmada = createdReservations[i].startReservation
    const horaFinalReservaConfirmada = createdReservations[i].endReservation
    const salaReservaConfirmada = createdReservations[i].room_ID
    const dataReservaConfirmada = createdReservations[i].date
    if (
      reserva.startReservation < horaFinalReservaConfirmada &&
      reserva.endReservation > horaInicioReservaConfirmada &&
      reserva.room_ID === salaReservaConfirmada &&
      reserva.date === dataReservaConfirmada
    ) {
      throw new Error("Há uma sobreposição de reserva");
    }
  }
}

function validateRoomCapacity (reserva, sala)  {
    // valida quantidade de pessoas maior que zero e número inteiro
    if (!Number.isInteger(reserva.peopleQuantity) || reserva.peopleQuantity <= 0) {
        throw new Error ("A quantidade de pessoas deve ser um número inteiro positivo")
    }
    // compara a quantidade de pessoas da reserva com a capacidade da sala
    if (reserva.peopleQuantity > sala.capacity) {
        throw new Error ("A quantidade de pessoas da reserva ultrapassa a capacidade da sala")
    }
}

function validateRoomOperatingHours(reserva, sala) {
    // compara o horário de início da reserva com o horário de abertura da sala
    if (reserva.startReservation < sala.openHour) {
        throw new Error ("O horário de início da reserva é anterior ao horário de abertura da sala")
    }
    // compara o horário de término da reserva com o horário de fechamento da sala
    if (reserva.endReservation > sala.closeHour) {
        throw new Error ("O horário de término da reserva é posterior ao horário de fechamento da sala ")
    }
}

function validateRoomStatus(sala) {
    // só valida as salas que estão com status AVAILABLE
    if (sala.status !== "AVAILABLE")
        throw new Error("Sala indisponível para reserva")
}
// centralização das validações de sala em uma função
function validateRoom (reserva) {
    const sala = rooms.find(room => room.ID === reserva.room_ID)
    if (!sala) {
        throw new Error("Sala não encontrada")
    }
    validateRoomStatus(sala)
    validateRoomCapacity(reserva, sala)
    validateRoomOperatingHours(reserva, sala)
    validateTimeInterval(reserva,sala)
}
// valida campos obrigatórios na reserva
function validateRequiredFields(reserva) {
    if (typeof reserva.room_ID !== "string" || reserva.room_ID.trim() === "") {
            throw new Error("A sala escolhida deve ser preenchida")
    }
    if (typeof reserva.userResponsible_ID !== "string" || reserva.userResponsible_ID.trim() === "") {
            throw new Error ("O responsável pela reserva deve ser preenchido")
    }
    if (typeof reserva.reason !== "string" || reserva.reason.trim() === ""){
            throw new Error("A razão da reserva deve ser preenchida")
    }
    if (typeof reserva.date !== "string" || reserva.date.trim() === ""){
            throw new Error("A data da reserva deve ser preenchida")
    }
    if (typeof reserva.startReservation !== "string" || reserva.startReservation.trim() === ""){
            throw new Error("O horário de início da reserva deve ser preenchido")
    }
    if (typeof reserva.endReservation !== "string" || reserva.endReservation.trim() === ""){
            throw new Error("O horário de término da reserva deve ser preenchido")
    }
    if (reserva.peopleQuantity === null || reserva.peopleQuantity === undefined || reserva.peopleQuantity === "") {
            throw new Error("A quantidade de pessoas deve ser preenchida.")
    }
}
// valida o formato da data e dos horários da reserva
function validateDateTimeFormat(reserva) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(reserva.date)) {
        throw new Error("O formato da data deve ser 'AAAA-MM-DD'")
    }
    const timeRegex = /^([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/;
    if (!timeRegex.test(reserva.startReservation) || !timeRegex.test(reserva.endReservation)) {
        throw new Error("O formato do horário deve ser 'HH:mm:ss'")
    }
}
// valida o intervalo de tempo das reservas
function validateTimeInterval(reserva, sala) {
    const [horaInicio, minutosInicio, segundosInicio] =
        reserva.startReservation.split(":").map(Number);
    const [horaFim, minutosFim, segundosFim] =
        reserva.endReservation.split(":").map(Number);

    const [horaAbertura, minutosAbertura] =
        sala.openHour.split(":").map(Number)

    const totalMinutosInicio = horaInicio * 60 + minutosInicio;
    const totalMinutosFim = horaFim * 60 + minutosFim;
    const totalMinutosAbertura = horaAbertura * 60 + minutosAbertura;
    const minutosDesdeAberturaInicio =
            totalMinutosInicio - totalMinutosAbertura;

        const minutosDesdeAberturaFim =
            totalMinutosFim - totalMinutosAbertura;
    if (
        minutosDesdeAberturaInicio % intervaloMinimoEmMinutos !== 0 ||
        minutosDesdeAberturaFim % intervaloMinimoEmMinutos !== 0
    ) {
        throw new Error(`Os horários devem respeitar intervalos de ${intervaloMinimoEmMinutos} minutos a partir da abertura da sala`);
    }
    if (segundosInicio !== 0 || segundosFim !== 0) {
        throw new Error("Os horários devem ser informados sem segundos adicionais");
    }
}
// função que valida a reserva
export function validateReservation(reserva) {
  validateRequiredFields(reserva)
  validateDateTimeFormat(reserva)
  dateCheck(reserva)
  isStartTimeAfterEndTime(reserva.startReservation, reserva.endReservation)
  validateRoom(reserva)
  reservationOverlap(reserva)


  return {
    message: "Reserva criada com sucesso",
    dataReserva: conversorData(reserva.date),
    inicioReserva: reserva.startReservation,
    fimReserva: reserva.endReservation
  }
}
