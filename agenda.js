import { formatHour, dataEHoraAtual } from "./utils.js";

import { intervaloMinimoEmMinutos, maximoDiasFuturos } from "./config.js";


const agendaHorariosDisponiveis = [];

// Gera a agenda individual de uma sala
function gerarAgenda(roomID, roomNumber, startShift, endShift, datasDisponiveis, dataAtual, horaAtual) {

    // Modelo de agenda
    const agendaSala = {
        room_ID: roomID,
        roomNumber: roomNumber,
        schedule: []
    };

    // Faz o loop até a última data disponível: Atualmente configurado como 15 dias
    for (let i = 0; i < datasDisponiveis.length; i++) {

        // Separa a hora em hora, minutos e segundos
        let [h, m, s] = startShift.split(":").map(Number);

        // Array de horários disponíveis começa a partir do horário de abertura
        const horariosDisponiveis = [startShift];

        // Enquanto o último horário disponivel for menor que o horário de fechamento, o loop funciona
        while (
            horariosDisponiveis[horariosDisponiveis.length - 1] < endShift
        ) {

            m += intervaloMinimoEmMinutos; // Aumenta os minutos com base no intervalo de minutos definidos

            if (m >= 60) {
                h += Math.floor(m / 60);
                m = m % 60;
            } // Arredondamento para transformar 60 minutos em hora

            const novoHorario = formatHour(h, m, s); // Formatação do novo horário

            // Impede horários posteriores ao fechamento
            if (novoHorario > endShift) {
                break;
            }

            horariosDisponiveis.push(novoHorario);
        }

        // Remove horários passados apenas no dia atual
        if (datasDisponiveis[i] === dataAtual) {

            for (let j = horariosDisponiveis.length - 1; j >= 0; j--) {

                if (horariosDisponiveis[j] <= horaAtual) {
                    horariosDisponiveis.splice(j, 1);
                }
            }
        }

        agendaSala.schedule.push({
            Data: datasDisponiveis[i],
            HorariosDisponiveis: horariosDisponiveis
        });
    }

    return agendaSala;
}

function initializeAgenda(rooms) {
    const { agora: hoje, dataAtual, horaAtual } = dataEHoraAtual();
    const datasDisponiveis = [];

    // Gera as datas disponíveis
    for (let i = 0; i <= maximoDiasFuturos; i++) {
        const data = new Date(hoje);

        data.setDate(data.getDate() + i);

        datasDisponiveis.push(
            data.toLocaleDateString("pt-BR")
        );
    }


    for (let i = 0; i < rooms.length; i++) {

        const room = rooms[i];

        // Ignora salas em manutenção ou inativas
        if (room.status !== "AVAILABLE") {
            continue;
        }

        const agendaSala = gerarAgenda(
            room.ID,
            room.number,
            room.openHour,
            room.closeHour,
            datasDisponiveis,
            dataAtual,
            horaAtual
        );

        agendaHorariosDisponiveis.push(agendaSala);
    }

    return agendaHorariosDisponiveis;

}

export { initializeAgenda, agendaHorariosDisponiveis };