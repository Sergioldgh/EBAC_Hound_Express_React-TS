import styled from 'styled-components';

export const HeaderContainer = styled.header`
    width: 100%;
    display: flex;
    justify-content: space-around;
    align-items: center;
    background-color: ${props => props.theme.colors.primary};
    padding: 1rem;

    @media (max-width: ${props => props.theme.breakpoints.tablet}) {
        flex-direction: column;
    }
    `;

    export const Logo = styled.img`
    width: 300px;
    `;

    export const Nav = styled.nav`
    display: flex;
    gap: 5px;
    
    a {
        color: #091e3f;
        padding: 0.7rem;
        text-decoration: none;
        background-color: #6AC6DE;
    }
`;