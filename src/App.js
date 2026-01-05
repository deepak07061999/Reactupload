// import logo from './logo.svg';
import './App.css';
import ThemeProvider from './themecontext';
import Login from './Login';

// import Dividing from './HandlingErrors';
function App() {
  return (
    <div className="App">
     

<ThemeProvider>

<Login />

</ThemeProvider>

{/* <Dividing /> */}

    </div>
  );
}

export default App;
