import { useTheme } from "../context/ThemeContext";

const Theme = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div style={{
        background: theme === 'light' ? 'white' : 'black',
        color: theme === 'light' ? 'black' : 'white',
        padding: '20px'
    }}>
      {theme}
      <button onClick={toggleTheme}>{theme}</button>
    </div>
  );
};

export default Theme;
