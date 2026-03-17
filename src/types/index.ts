export type Status = "Pendiente" | "En tránsito" | "Entregado";

export interface HistoryEntry {
    estado: Status;
    fechaHora: string;
}

export interface Guide {
    numero: string;
    destinatario: string;
    estado: Status;
    origen: string;
    destino: string;
    fecha: string;
    historial: HistoryEntry[];
}