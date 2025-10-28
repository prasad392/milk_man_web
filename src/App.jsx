
import { BrowserRouter } from 'react-router-dom';
import './App.css'
import Header from './components/header/header'
import 'bootstrap/dist/css/bootstrap.min.css';

import Approutes from './approutes/approutes';
import Dynamicnav from './components/dynamicnav/dynamicnav';
import Footer from './components/footer/footer';
function App() {
  return (
    <BrowserRouter>
      <Header/>
      <Dynamicnav/>
      <Approutes/>
      <Footer/>
    </BrowserRouter>
  )
}

export default App
