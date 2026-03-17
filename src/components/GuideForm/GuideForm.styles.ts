import styled from 'styled-components';

export const FormContainer = styled.form`
    max-width: 800px;
    margin: 2rem auto;
    padding: 2rem;
    background-color: ${props => props.theme.colors.white};
    border-radius: 12px;
    box-shadow: 0 5px 12px rgba(0, 0, 0, 0.1);
    text-align: center;

    @media (max-width: ${props => props.theme.breakpoints.mobile}) {
        padding: 1rem;
        margin: 1rem;
    }
`;

export const Fieldset = styled.fieldset`
    border: none;
    margin-bottom: 2rem;
    padding: 0;

    legend {
        font-size: 1.2rem;
        font-weight: bold;
        margin-bottom: 1.5rem;
        color: ${props => props.theme.colors.primary};
    }
`;

export const InputGroup = styled.div`
    display: flex;
    flex-direction: column;
    margin-bottom: 1.2rem;
    text-align: left;

    label {
        margin-bottom: 0.4rem;
        font-weight: 600;
        color: ${props => props.theme.colors.primary};
    }

    input, select {
        padding: 0.6rem;
        border: 1px solid #ccc;
        border-radius: 8px;
        font-size: 1rem;
        font-family: inherit;
        transition: border-color 0.2s, box-shadow 0.2s;

    &:focus {
        border-color: ${props => props.theme.colors.secondary};
        box-shadow: 0 0 0 2px rgba(106, 198, 222, 0.2);
        outline: none;
        }
    }

    input[type="date"], input[type="number"] {
        cursor: pointer;
    }

    @media (max-width: ${props => props.theme.breakpoints.mobile}) {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;

        label {
        width: 35%;
        margin-bottom: 0;
        }

        input, select {
        width: 60%;
        }
    }
`;

export const SubmitButton = styled.button`
    width: 100%;
    padding: 0.85rem;
    background-color: ${props => props.theme.colors.primary};
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: background-color 0.3s ease, color 0.3s ease;
    margin-top: 1rem;

    &:hover {
        background-color: ${props => props.theme.colors.secondary};
        color: ${props => props.theme.colors.primary};
    }

    &:active {
        transform: scale(0.98);
    }
`;

export const ErrorMessage = styled.span`
    color: ${props => props.theme.colors.error};
    font-size: 0.85rem;
    margin-top: 0.3rem;
    font-weight: bold;
`;