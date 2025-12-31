const Header = ({ toggleTheme, isLightTheme }) => {
  return (
    <header>
      <button className="theme-toggle" onClick={toggleTheme}>
        {isLightTheme ? 'Тёмная тема' : 'Светлая тема'}
      </button>
      <h1>Морой</h1>
      <h2>Самый быстрый призрак в игре</h2>
    </header>
  );
};

export default Header;
