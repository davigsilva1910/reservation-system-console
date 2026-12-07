import { formatHour, dataEHoraAtual } from "./utils.js"

const startShift = "08:00:00"
const endShift = "22:00:00"
const intervaloMinimoEmMinutos = 30

let [startH, startM, startS] = startShift.split(":").map(Number);
let [endH, endM, endS] = endShift.split(":").map(Number);

// const hoje = new Date();

// const dataAtual = new Date().toLocaleDateString('pt-BR');

// const horaAtual = new Date().toLocaleTimeString('pt-BR', {
//     timeZone: 'America/Sao_Paulo'
// });

const { agora: hoje, dataAtual, horaAtual } = dataEHoraAtual();

const agendaHorariosDisponiveis = []

const datasDisponiveis = [];

for (let i = 0; i <= 15; i++) {
    const data = new Date(hoje);

    data.setDate(data.getDate() + i);

    datasDisponiveis.push(
        data.toLocaleDateString('pt-BR')
    );
}

for (let i = 0; i < datasDisponiveis.length; i++) {

    let [h, m, s] = startShift.split(":").map(Number);

    const horariosDisponiveis = [startShift];

    while (horariosDisponiveis[horariosDisponiveis.length - 1] < endShift) {

        m += intervaloMinimoEmMinutos;

        if (m >= 60) {
            h += Math.floor(m / 60);
            m = m % 60;
        }

        horariosDisponiveis.push(formatHour(h, m, s));
    }

    agendaHorariosDisponiveis.push({
        Data: datasDisponiveis[i],
        HorariosDisponiveis: horariosDisponiveis
    });
}

const agendaDoDia = agendaHorariosDisponiveis[0]
const horariosDisponiveisNoDia = agendaDoDia.HorariosDisponiveis

for (let i = horariosDisponiveisNoDia.length - 1; i >= 0; i--) {
    if (horariosDisponiveisNoDia[i] <= horaAtual) {
        horariosDisponiveisNoDia.splice(i, 1);
    }
}

export {agendaHorariosDisponiveis};