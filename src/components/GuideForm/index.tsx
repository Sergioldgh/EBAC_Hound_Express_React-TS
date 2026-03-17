import React, { useState } from 'react';
import type { Guide, Status } from '../../types';
import { 
    FormContainer, 
    Fieldset, 
    InputGroup, 
    SubmitButton 
} from './GuideForm.styles';

interface Props {
    onAddGuide: (guide: Guide) => void;
    existingNumbers: string[];
}

const GuideForm = ({ onAddGuide, existingNumbers }: Props) => {
    const [formData, setFormData] = useState({
        numero: '',
        destinatario: '',
        origen: '',
        destino: '',
        fecha: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (existingNumbers.includes(formData.numero)) {
        alert("El nÚmero de guÍa ya existe");
        return;
        }

        const newGuide: Guide = {
        ...formData,
        estado: "Pendiente" as Status,
        historial: [{
            estado: "Pendiente" as Status,
            fechaHora: new Date().toLocaleString()
        }]
        };

        onAddGuide(newGuide);
        setFormData({ numero: '', destinatario: '', origen: '', destino: '', fecha: '' });
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value
        });
    };

    return (
        <FormContainer onSubmit={handleSubmit}>
        <Fieldset>
            <legend>Indique la información de su guía</legend>
            <InputGroup>
            <label>Número de guía:</label>
            <input 
                type="number" 
                name="numero" 
                value={formData.numero} 
                onChange={handleChange} 
                required 
            />
            </InputGroup>
            
            <InputGroup>
            <label>Origen:</label>
            <input 
                type="text" 
                name="origen" 
                value={formData.origen} 
                onChange={handleChange} 
                required 
            />
            </InputGroup>

            <InputGroup>
            <label>Destino:</label>
            <input 
                type="text" 
                name="destino" 
                value={formData.destino} 
                onChange={handleChange} 
                required 
            />
            </InputGroup>

            <InputGroup>
            <label>Destinatario:</label>
            <input 
                type="text" 
                name="destinatario" 
                value={formData.destinatario} 
                onChange={handleChange} 
                required 
            />
            </InputGroup>

            <InputGroup>
            <label>Fecha creación:</label>
            <input 
                type="date" 
                name="fecha" 
                value={formData.fecha} 
                onChange={handleChange} 
                required 
            />
            </InputGroup>

        </Fieldset>
        <SubmitButton type="submit">Registrar Guía</SubmitButton>
        </FormContainer>
    );
};

export default GuideForm;