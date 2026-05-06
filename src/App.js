import './App.css';
import { React,useState, useEffect } from 'react';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import { DsSanpham } from './components/Sanpham';

function loadScript(path){
  const script = document.createElement('script');
  script.type="text/javascript";
  script.src = path;
  // script.async = true;
  document.body.appendChild(script);
}

function App() {
  return (
    <div className="App">
      <header>
        <Header/>
      </header>
      {/* <DsSanpham/> */}
      <Footer/>
    </div>
  );
}

export default App;
