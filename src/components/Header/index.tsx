import { HeaderContainer, Logo, Nav } from './Header.styles';
import LogoImg from '../../assets/img/logoAzulBlancoHE.png';

const Header = () => (
    <HeaderContainer>
        <Logo src={LogoImg} alt="Logo" />
        <Nav>
            <a href="#inicio">Inicio</a>
            <a href="#registro">Registro</a>
            <a href="#estado">Estado</a>
            <a href="#listaguías">Lista de Guías</a>
            <a href="#buscarguías">Buscar Guías</a>
            <a href="#historialguías">Historial de Guias</a>
        </Nav>
    </HeaderContainer>
);

export default Header;