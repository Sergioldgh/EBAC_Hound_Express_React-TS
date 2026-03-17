import styled from 'styled-components';

export const ListContainer = styled.section`
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
`;

export const GuideCard = styled.div`
    border: 1px solid ${props => props.theme.colors.primary};
    padding: 1.5rem;
    border-radius: 8px;
    background-color: white;
    text-align: center;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);

    h3 { margin: 0 0 0.5rem 0; color: ${props => props.theme.colors.primary}; }
    p { margin: 0.2rem 0; color: #555; }
`;

export const ButtonGroup = styled.div`
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-top: 1rem;
`;

export const ActionButton = styled.button`
    padding: 0.5rem 1rem;
    background-color: ${props => props.theme.colors.primary};
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    &:hover { background-color: ${props => props.theme.colors.secondary}; color: ${props => props.theme.colors.primary}; }
`;

export const HistorySection = styled.div`
    margin-top: 1.5rem;
    padding-top: 1rem;
    border-top: 1px dashed #ccc;
    text-align: left;
`;

export const HistoryItem = styled.div`
    font-size: 0.85rem;
    margin-bottom: 0.5rem;
    display: flex;
    justify-content: space-between;
    
    span.status {
        font-weight: bold;
        color: ${props => props.theme.colors.primary};
    }
    
    span.date {
        color: #888;
    }
`;