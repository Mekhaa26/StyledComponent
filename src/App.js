import React ,{Component} from 'react';
import { BrowserRouter , Routes ,Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar';
import Contact from './components/Contact';
import Index from './components/Index';
import Work from './components/Work';
import Portfolio from './components/Portfolio';
import Profile from './components/Profile';
import SocialMedia from './components/SocialMedia';
import About from './components/About';


class App extends Component{
  render() {
    return(
      <BrowserRouter>
        <Navbar/>
        <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Work" element={<Work/>} />
        <Route path="/Portfolio" element={<Portfolio/>} />
        <Route path="/Profile" element={<Profile/>} />
        <Route path="/SocialMedia" element={<SocialMedia/>} />
        <Route path="/About" element={<About/>} />
        </Routes>
      </BrowserRouter>
    )
  }
}
export default App;