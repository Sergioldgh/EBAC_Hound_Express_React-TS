import { useState } from 'react';
import type { Guide } from '../../types';
import { 
    ListContainer, 
    GuideCard, 
    ButtonGroup, 
    ActionButton, 
    HistorySection, 
    HistoryItem 
    } from './GuideList.styles';

    interface Props {
    guides: Guide[];
    onUpdateStatus: (index: number) => void;
    }

    const GuideList = ({ guides, onUpdateStatus }: Props) => {
    const [visibleHistory, setVisibleHistory] = useState<number | null>(null);

    const toggleHistory = (index: number) => {
        setVisibleHistory(visibleHistory === index ? null : index);
    };

    return (
        <ListContainer>
        <h2 style={{ textAlign: 'center' }}>Panel de Control de Guías</h2>
        {guides.length === 0 ? (
            <p style={{ textAlign: 'center' }}>No hay guías para mostrar. ¡Registra la primera!</p>
        ) : (
            guides.map((guia, index) => (
            <GuideCard key={guia.numero}>
                <h3>📦 Guía #: {guia.numero}</h3>
                <p><strong>Para:</strong> {guia.destinatario}</p>
                <p><strong>Estado Actual:</strong> {guia.estado}</p>
                <p><strong>Ruta:</strong> {guia.origen} ➔ {guia.destino}</p>
                
                <ButtonGroup>
                <ActionButton onClick={() => onUpdateStatus(index)}>
                    Siguiente Estado ➔
                </ActionButton>
                <ActionButton onClick={() => toggleHistory(index)}>
                    {visibleHistory === index ? 'Ocultar Historial' : 'Ver Historial'}
                </ActionButton>
                </ButtonGroup>

                {visibleHistory === index && (
                <HistorySection>
                    <h4>Historial de Movimientos:</h4>
                    {guia.historial.map((h, i) => (
                    <HistoryItem key={i}>
                        <span className="status">{h.estado}</span>
                        <span className="date">{h.fechaHora}</span>
                    </HistoryItem>
                    ))}
                </HistorySection>
                )}
            </GuideCard>
            ))
        )}
        </ListContainer>
    );
};

export default GuideList;