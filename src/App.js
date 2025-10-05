
import './App.css';
import { createContext, useContext } from 'react';
import { useState } from 'react'; 
  
// Ex2
// Шаг 1: Создаем контекст

const ThemeContext = createContext();

// Компонент, использующий контекст

const ThemeButton = () => {
  // Шаг 2: Используем useСontext для доступа к контексту
  const theme = useContext(ThemeContext);

  return (
    <button style={{ background: theme.background, color: theme.foreground }}>
      Tmemed Button
    </button>
  );
};

// Компонент, который устанавливает контекст

function App() {
  // Шаг 3: Определяем состояние, которое будет передаваться через контекст
  const [theme, setTheme] = useState({
    background: 'lightgray',
    foreground: 'purple',
  })

  // Шаг 4: Оборачиваем компаоненты, которые должны использовать контекст, в провайдер контекста

  return (
    <ThemeContext.Provider value={theme}>
      <div className="App">
        <h1>Использование React.Context</h1>
        <ThemeButton />
        <button onClick={() => setTheme({
          background: 'black',
          foreground: 'white',
        })}
        >Сменить тему</button>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
