

import { createContext, useContext } from 'react';
import { useState } from 'react'; 
  
// // Ex2
// // Шаг 1: Создаем контекст

// const ThemeContext = createContext();

// // Компонент, использующий контекст

// const ThemeButton = () => {
//   // Шаг 2: Используем useСontext для доступа к контексту
//   const theme = useContext(ThemeContext);

//   return (
//     <button style={{ background: theme.background, color: theme.foreground }}>
//       Tmemed Button
//     </button>
//   );
// };

// // Компонент, который устанавливает контекст

// function App() {
//   // Шаг 3: Определяем состояние, которое будет передаваться через контекст
//   const [theme, setTheme] = useState({
//     background: 'lightgray',
//     foreground: 'purple',
//   })

//   // Шаг 4: Оборачиваем компаоненты, которые должны использовать контекст, в провайдер контекста

//   return (
//     <ThemeContext.Provider value={theme}>
//       <div className="App">
//         <h1>Использование React.Context</h1>
//         <ThemeButton />
//         <button onClick={() => setTheme({
//           background: 'black',
//           foreground: 'white',
//         })}
//         >Сменить тему</button>
//       </div>
//     </ThemeContext.Provider>
//   );
// }


// EX3

// Создаем контексты для темы и заметок

const ThemeContext = createContext();
const NotesContext = createContext();

// Создаем пользовательские хуки для удобства испольщзования контекстов

const useTheme = () => useContext(ThemeContext);
const useNotes = () => useContext(NotesContext);

// Компонент, отображающий список заметок

const NotesList = () => {
  const { notes } = useNotes();
  return (
    <ul>
      {notes.map((note, index) => ( // используем метод map, который работает с каждым элементом, 
      // note - текст внутри элемента и index - индекс элемента внутри 
        <li key={index}>{note}</li> // note - текст внутри элемента li
      ))}
    </ul>
  );
};

// Компонент, позволяющий добавлять заметки

const NoteInput = () => {
  // Стандартный способ работы с полями ввода **** 
  const [inputValue, setInputValue] = useState('');
  const { addNote } = useNotes();

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };
  // *****

  const handleAddNote = () => {
    addNote(inputValue); // запускаем 
    setInputValue(''); // обнуляем значение внутри поля ввода
  };
  
  // разметка 
  return (
    <div>
      <input value={inputValue} onChange={handleInputChange}/>
      <button onClick={handleAddNote}>Добавить</button>
    </div>
  );
};

// Компонент для переключения темы

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme(); // создаем функцию toggleTheme
  return (
    <button onClick={toggleTheme}>Нажми чтобы переключиться на {theme === 'light' ? 'темную' : 'светлую'} тему </button>

  );
};

const App = () => {
  const [theme, setTheme] = useState('light'); // переключение темы, изначально будет светлая
  const [notes, setNotes] = useState(['Элемент списка 1', 'Элемент списка 2']); // список, добавили элемент списка 1 и 2

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  const addNote = (note) => { // пробегаемся по всему массиву 
    setNotes((prevNotes) => [...prevNotes, note]); // ...prevNotes - Элемент списка 1, Элемент списка 2 и note - добавляем новые 
  };


  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <NotesContext.Provider value={{ notes, addNote }}>
        <div className='content' style={{
          color: theme === 'light' ? 'black' : 'white',
          background: theme === 'light' ? 'white' : 'black',
        }}>
          <h1>Список</h1>
          <ThemeToggle />
          <NotesList />
          <NoteInput />
        </div>
      </NotesContext.Provider>
    </ThemeContext.Provider>
  );
};


export default App;
