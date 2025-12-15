import React from 'react'
import { useContext } from 'react'
import {themeContext} from './ThemeProvider'


const ThemeGetter = () => {
    const {theme,setTheme} = useContext(themeContext);
    const changeTheme = () => {
        setTheme(theme === "light" ? "dark" : "light");
    }   

  return (
    <div>
        <h2>Mode : {theme}</h2>
      <button onClick={changeTheme} style={
       { backgroundColor: "yellow",
         color:"black"}
      } >Change Mode</button>
    </div>
  )
}

export default ThemeGetter
