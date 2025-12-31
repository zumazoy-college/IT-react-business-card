import { useState } from 'react';

const Footer = () => {
  const [response, setResponse] = useState('');
  const [isResponseVisible, setIsResponseVisible] = useState(false);

  const moroiResponses = [
    "Я чувствую твой страх... он питает меня.",
    "Ты будешь следующим. Я уже выбрал тебя.",
    "Свет не спасёт тебя на этот раз.",
    "Я становлюсь сильнее с каждой душой...",
    "Ты слышишь эти шаги? Они становятся ближе.",
    "Беги... это сделает охоту интереснее.",
    "Твои устройства не помогут тебя найти меня.",
    "Я был здесь до тебя... и останусь после."
  ];

  const hideResponses = [
    "Где ты? Я найду тебя...",
    "Ты думаешь, что можешь спрятаться от меня?",
    "Я знаю все твои укрытия...",
    "Ш-ш-ш... не дыши так громко.",
    "Ты только отсрочиваешь неизбежное.",
    "Я найду тебя по твоему дыханию...",
    "Даже в шкафу ты не в безопасности.",
    "Ты не первый, кто пытается спрятаться..."
  ];

  const handleAsk = () => {
    setResponse(moroiResponses[Math.floor(Math.random() * moroiResponses.length)]);
    setIsResponseVisible(true);
    
    // Анимация мерцания страницы
    document.body.style.animation = 'none';
    void document.body.offsetWidth;
    document.body.style.animation = 'flicker 0.3s 2';
  };

  const handleHide = () => {
    setResponse(hideResponses[Math.floor(Math.random() * hideResponses.length)]);
    setIsResponseVisible(true);
    
    // Эффект затемнения
    document.body.style.filter = 'brightness(70%)';
    setTimeout(() => {
      document.body.style.filter = 'brightness(100%)';
    }, 500);
  };

  return (
    <footer>
      <p>"Ты думаешь, что можешь изучить меня? Я буду изучать тебя... изнутри."</p>
      <div className="interaction">
        <button className="interaction-btn" onClick={handleAsk}>Спросить у Мороя</button>
        <button className="interaction-btn" onClick={handleHide}>Спрятаться</button>
        {isResponseVisible && (
          <div className="response">{response}</div>
        )}
      </div>
    </footer>
  );
};

export default Footer;
