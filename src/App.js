import './App.css';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import About from './components/About';  
import Alert from './components/Alert';     
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from 'react-router-dom';
function App() {

  return (
    <>
   <Router>
  <Navbar title="Textutils3" />
  <Alert alert="this is alert" />

  <div className="container my-3">
    <Routes>
      <Route path="/about" element={<About />} />
      <Route
        path="/"
        element={<Textform heading="Enter the text to analyze" />}
      />
    </Routes>
  </div>
</Router> 
  </>
  );
  
}

export default App;
