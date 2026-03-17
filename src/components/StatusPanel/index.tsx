import type { Guide } from '../../types';
import { 
    PanelContainer, 
    StatusCard, 
    IconCircle, 
    Title, 
    DetailCount 
} from './StatusPanel.styles';
import ImgBox from '../../assets/img/box.png';
import ImgBus from '../../assets/img/bus.png';
import ImgDelivered from '../../assets/img/delivered.png';

interface Props {
    guides: Guide[];
}

const StatusPanel = ({ guides }: Props) => {

    const pending = guides.filter(g => g.estado === "Pendiente").length;
    const inTransit = guides.filter(g => g.estado === "En tránsito").length;
    const delivered = guides.filter(g => g.estado === "Entregado").length;

    return (
            <PanelContainer>
            <StatusCard>
                <IconCircle>
                    <img src={ImgBox} alt="img_box"></img>
                </IconCircle>
                <Title>Guías Pendientes</Title>
                <DetailCount>{pending}</DetailCount>
            </StatusCard>

            <StatusCard>
                <IconCircle>
                    <img src={ImgBus} alt="img_bus"></img>
                </IconCircle>
                <Title>Guías en Tránsito</Title>
                <DetailCount>{inTransit}</DetailCount>
            </StatusCard>

            <StatusCard>
                <IconCircle>
                    <img src={ImgDelivered} alt="img_delivered"></img>
                </IconCircle>
                <Title>Guías Entregadas</Title>
                <DetailCount>{delivered}</DetailCount>
            </StatusCard>
            </PanelContainer>
    );
};

export default StatusPanel;