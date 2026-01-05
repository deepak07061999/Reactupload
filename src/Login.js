import React, { useContext } from "react";
import ThemeProvider from "./themecontext";

function Login(){


const {theme,toggleTheme} =useContext(Themecontext);

return(

<div className={theme}>

<h3>Loginform</h3>

<input type="text" placeholder="username" />

<br></br>

<input type="text" placeholder="password" />
<br></br>
<button onClick={toggleTheme}>

switch to {theme === "dark" ? "Light" : "Dark"}

</button>

</div>

);


}

export default Login;