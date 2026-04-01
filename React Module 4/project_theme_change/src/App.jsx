import { useState } from "react";
import { ThemeContext } from "./themecontext";
import Home from "./Components/Home";
import "./App.css";

function App() {
  const [theme, settheme] = useState("light");

  function toggletheme() {
    settheme(prev => (prev === "dark" ? "light" : "dark"));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggletheme }}>
      <div className={theme === "dark" ? "dark-mode" : "light-mode"}>
        <Home />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
