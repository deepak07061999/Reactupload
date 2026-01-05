import React, { createContext, useState } from "react";

export const Themecontext=createContext();

function ThemeProvider({children}){

const [theme,setTheme]=useState("dark");

const toggleTheme = () =>{

    setTheme(theme === "dark" ? "light" : "dark" );
};




return(

    <ThemeProvider.Provider value={{theme,toggleTheme}}>

{children}


    </ThemeProvider.Provider>


);




}

export default ThemeProvider;