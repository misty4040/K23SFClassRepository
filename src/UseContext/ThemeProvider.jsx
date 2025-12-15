import React, { useState } from 'react'
import ThemeGetter from './ThemeGetter'

export const themeContext = React.createContext();

const ThemeProvider = () => {
    const[theme,setTheme] = useState("light");

    const appStyle ={
        width: "50vw",
        height: "30vh",
        margin: "auto",
        flexDirection: "column",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor : theme === "light" ? "white":"black",
        color : theme === "light" ? "black":"white",
    }
  return (
    <div style={appStyle}>
      <themeContext.Provider value={{theme,setTheme}}>
        <ThemeGetter/>
      </themeContext.Provider>

        
    </div>
  )
}

export default ThemeProvider
