import { useState } from 'react';
import Header from './elements/Header';
import GhostCard from './elements/GhostCard';
import Footer from './elements/Footer';
import './App.css';

function App() {
  const [isLightTheme, setIsLightTheme] = useState(false);

  const toggleTheme = () => {
    document.body.classList.toggle('light-theme');
    setIsLightTheme(!isLightTheme);
  };

  return (
    <div className="App">
      <Header toggleTheme={toggleTheme} isLightTheme={isLightTheme} />
      <main>
        <GhostCard />
      </main>
      <Footer />
    </div>
  );
}

export default App;
