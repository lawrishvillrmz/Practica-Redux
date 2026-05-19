import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from './theme/theme';
import GlobalStyles from './theme/GlobalStyles';
import Header from './components/Header';
import MusicLibraryMain from './components/Library/MusicLibraryMain';
import SongDetail from './components/SongDetail/SongDetail';

function App() {
  const [busqueda, setBusqueda] = useState('');
  const [url, setUrl] = useState('');

  const handleBuscar = () => {
    if (!busqueda.trim()) return;
    setUrl(`https://theaudiodb.com/api/v1/json/2/searchalbum.php?s=${busqueda}`);
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <BrowserRouter>
        <Header onBuscar={handleBuscar} busqueda={busqueda} setBusqueda={setBusqueda} />
        <Routes>
          <Route path="/" element={<MusicLibraryMain url={url} />} />
          <Route path="/song/:songId/:albumId" element={<SongDetail />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;