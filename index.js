import { agendaHorariosDisponiveis } from "./agenda.js"

const reservation1 = {
  "ID": "99999999-9999-9999-9999-999999999991",
  "createdAt": "2026-12-08T12:42:49.573Z",
  "createdBy": "anonymous",
  "modifiedAt": "2026-12-08T12:42:49.573Z",
  "modifiedBy": "anonymous",
  "room_ID": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
  "userResponsible_ID": "11111111-1111-1111-1111-111111111111",
  "startReservation": "09:00:00",
  "endReservation": "10:00:00",
  "reason": "Daily Team Meeting",
  "date": "2026-12-08",
  "peopleQuantity": 4,
  "status": "CONFIRMED"
}

function conversorData(data) {
  const date = data.date
  
  // const primeiroIndice = date.indexOf("-")
  // const segundoIndice = date.indexOf("-", primeiroIndice + 1)
  // console.log(`O primeiro '-' está na posição ${primeiroIndice} e o segundo '-' está na posição ${segundoIndice}`)
  const ano = date.slice(0, 4)
  const mes = date.slice(5, 7);
  const dia = date.slice(8, 10)
  const newDateFormat = `${dia}/${mes}/${ano}`
  return newDateFormat
  // console.log(newDateFormat)
}

// conversorData(reservation1)
// console.log(reservation1)

// const dataConvertida = conversorData(reservation1)
// console.log("A data convertida é: " + dataConvertida)
// console.log(`agendaHorariosDisponiveis[1].Data é: ${agendaHorariosDisponiveis[1].Data}`)
// const resultado = dataConvertida === agendaHorariosDisponiveis[1].Data
// console.log(resultado)


for(let i = 0; i < agendaHorariosDisponiveis.length; i++) {
  if(agendaHorariosDisponiveis[i].Data === conversorData(reservation1)) {
    // console.log(`O indice ${i} tem a mesma data da agenda`)
    const horariosDisponiveisNaAgendaDoDia = agendaHorariosDisponiveis[i].HorariosDisponiveis

    const indiceHoraInicialDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservation1.startReservation);
    const indiceHoraFinalDaReserva = horariosDisponiveisNaAgendaDoDia.indexOf(reservation1.endReservation);


    horariosDisponiveisNaAgendaDoDia.splice(indiceHoraInicialDaReserva, indiceHoraFinalDaReserva - indiceHoraInicialDaReserva)
  }
}

// console.log(agendaHorariosDisponiveis[1].HorariosDisponiveis)
console.log(agendaHorariosDisponiveis)