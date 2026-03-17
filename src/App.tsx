import { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles } from './styles/GlobalStyles';
import { theme } from './styles/theme';
import Header from './components/Header';
import BannerHeader from './components/Banner';
import StatusPanel from './components/StatusPanel';
import GuideForm from './components/GuideForm';
import type { Guide } from './types';
import GuideList from './components/GuideList';

function App() {
  const [guides, setGuides] = useState<Guide[]>([]);

  const addGuide = (newGuide: Guide) => {
    setGuides([...guides, newGuide]);
  };

  const updateStatus = (index: number) => {
    const newGuides = [...guides];
    const statusOrder: Guide['estado'][] = ["Pendiente", "En tránsito", "Entregado"];
    const currentIdx = statusOrder.indexOf(newGuides[index].estado);

    if (currentIdx < statusOrder.length - 1) {
      const nextStatus = statusOrder[currentIdx + 1];
      newGuides[index].estado = nextStatus;
      newGuides[index].historial.push({
        estado: nextStatus,
        fechaHora: new Date().toLocaleString()
      });
      setGuides(newGuides);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Header />
      <main>
        <BannerHeader />
        <StatusPanel guides={guides} />
        <GuideForm 
          onAddGuide={addGuide} 
          existingNumbers={guides.map(g => g.numero)} 
        />
        <GuideList 
          guides={guides} 
          onUpdateStatus={updateStatus}
          onViewHistory={(idx) => alert(JSON.stringify(guides[idx].historial))} 
        />
      </main>
    </ThemeProvider>
  );
}

export default App;