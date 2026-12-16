import { formatHour, dataEHoraAtual } from "./utils.js";
import { rooms } from "./room.js";

const intervaloMinimoEmMinutos = 30;
const maximoDiasFuturos = 15;

const { agora: hoje, dataAtual, horaAtual } = dataEHoraAtual();

const agendaHorariosDisponiveis = [];
const datasDisponiveis = [];

// Gera as datas disponíveis
for (let i = 0; i <= maximoDiasFuturos; i++) {
    const data = new Date(hoje);

    data.setDate(data.getDate() + i);

    datasDisponiveis.push(
        data.toLocaleDateString("pt-BR")
    );
}

// Gera a agenda individual de uma sala
function gerarAgenda(roomID, roomNumber, startShift, endShift) {

    const agendaSala = {
        room_ID: roomID,
        roomNumber: roomNumber,
        schedule: []
    };

    for (let i = 0; i < datasDisponiveis.length; i++) {

        let [h, m, s] = startShift.split(":").map(Number);

        const horariosDisponiveis = [startShift];

        while (
            horariosDisponiveis[horariosDisponiveis.length - 1] < endShift
        ) {

            m += intervaloMinimoEmMinutos;

            if (m >= 60) {
                h += Math.floor(m / 60);
                m = m % 60;
            }

            const novoHorario = formatHour(h, m, s);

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

// Gera as agendas de todas as salas disponíveis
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
        room.closeHour
    );

    agendaHorariosDisponiveis.push(agendaSala);
}

// Exibe todas as agendas
console.log(agendaHorariosDisponiveis);

// Consulta a agenda da sala 101
const agendaSala101 = agendaHorariosDisponiveis.find(
    agenda => agenda.roomNumber === 101
);

console.log("Agenda da sala 101:");
console.log(agendaSala101);

export { agendaHorariosDisponiveis, gerarAgenda };