import styled from 'styled-components';

export const PanelContainer = styled.article`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
    gap: 1.5rem;
    padding: 2rem;
`;

export const StatusCard = styled.div`
    background-color: ${props => props.theme.colors.primary};
    color: white;
    padding: 1.5rem;
    border-radius: 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: transform 0.2s ease-in-out;

    &:hover {
        transform: translateY(-5px);
    }
`;

export const IconCircle = styled.div`
    font-size: 2rem;
    margin-bottom: 1rem;
    background-color: ${props => props.theme.colors.secondary};
    color: ${props => props.theme.colors.primary};
    padding: 0.5rem;
    border-radius: 50%;
    width: 3.5rem;
    height: 3.5rem;
    display: flex;
    justify-content: center;
    align-items: center;

    img {
        width: 40px;
        height: 40px;
    }
`;

export const Title = styled.p`
    font-size: 1rem;
    font-weight: 600;
    text-align: center;
    margin-bottom: 0.5rem;
    text-transform: uppercase;
`;

export const DetailCount = styled.p`
    font-size: 2.5rem;
    font-weight: bold;
    color: ${props => props.theme.colors.secondary};
    margin: 0;
`;