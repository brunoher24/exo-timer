import './App.css'

import { useState } from 'react';
import useSound from 'use-sound';

import useOnlineStatus from './hooks/useOnlineStatus'
import Offline from './components/Offline'
import InstallPrompt from './components/InstallPrompt'
import brasDroit from './assets/audio/bras-droit.mp3';
import brasGauche from './assets/audio/bras-gauche.mp3';
import lesDeuxBras from './assets/audio/les-deux-bras.mp3';
import finEntrainement from "./assets/audio/fin-entrainement.mp3";
import serie2 from "./assets/audio/serie-2.mp3";
import serie3 from "./assets/audio/serie-3.mp3";
import serie4 from "./assets/audio/serie-4.mp3";
import serie5 from "./assets/audio/serie-5.mp3";
import serie6 from "./assets/audio/serie-6.mp3";
import serie7 from "./assets/audio/serie-7.mp3";
import serie8 from "./assets/audio/serie-8.mp3";
import serie9 from "./assets/audio/serie-9.mp3";
import serie10 from "./assets/audio/serie-10.mp3";
import serie11 from "./assets/audio/serie-11.mp3";
import serie12 from "./assets/audio/serie-12.mp3";
import serie13 from "./assets/audio/serie-13.mp3";
import serie14 from "./assets/audio/serie-14.mp3";
import serie15 from "./assets/audio/serie-15.mp3";
import serieLast from "./assets/audio/serie-last.mp3";
import brasDroitImg from "./assets/bras-droit.webp";
import brasGaucheImg from "./assets/bras-gauche.webp";
import lesDeuxBrasImg from "./assets/les-deux-bras.webp";


function App() {
  
  const isOnline = useOnlineStatus();
  const [sessionHasStarted, setSessionHasStarted] = useState(false);
  const [sessionIsOver, setSessionIsOver] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  const [formData, setFormData] = useState({seconds: 30, repetitionNbr: 5});
  const [moveIndex, setMoveIndex] = useState(0);
  const [repetitionNbr, setRepetitionNbr] = useState(1);
  const [timeLeft, setTimeLeft] = useState(0);

  const [brasDroitPlay] = useSound(brasDroit, {volume: 1});
  const [brasGauchePlay] = useSound(brasGauche, {volume: 1});
  const [lesDeuxBrasPlay] = useSound(lesDeuxBras, {volume: 1});
  const [finEntrainementPlay] = useSound(finEntrainement, {volume: 1})
  const [serie2Play] = useSound(serie2, {volume: 1})
  const [serie3Play] = useSound(serie3, {volume: 1})
  const [serie4Play] = useSound(serie4, {volume: 1})
  const [serie5Play] = useSound(serie5, {volume: 1})
  const [serie6Play] = useSound(serie6, {volume: 1})
  const [serie7Play] = useSound(serie7, {volume: 1})
  const [serie8Play] = useSound(serie8, {volume: 1})
  const [serie9Play] = useSound(serie9, {volume: 1})
  const [serie10Play] = useSound(serie10, {volume: 1})
  const [serie11Play] = useSound(serie11, {volume: 1})
  const [serie12Play] = useSound(serie12, {volume: 1})
  const [serie13Play] = useSound(serie13, {volume: 1})
  const [serie14Play] = useSound(serie14, {volume: 1})
  const [serie15Play] = useSound(serie15, {volume: 1})
  const [serieLastPlay] = useSound(serieLast, {volume: 1})


  const MOVES = [
    {name:"Bras droit", playSound:brasDroitPlay, img: brasDroitImg}, 
    {name:"Bras gauche", playSound:brasGauchePlay, img: brasGaucheImg}, 
    {name:"Les deux bras", playSound:lesDeuxBrasPlay, img: lesDeuxBrasImg}
  ];

  const SERIES = [
    {number:2, playSound:serie2Play},
    {number:3, playSound:serie3Play},
    {number:4, playSound:serie4Play},
    {number:5, playSound:serie5Play},
    {number:6, playSound:serie6Play},
    {number:7, playSound:serie7Play},
    {number:8, playSound:serie8Play},
    {number:9, playSound:serie9Play},
    {number:10, playSound:serie10Play},
    {number:11, playSound:serie11Play},
    {number:12, playSound:serie12Play},
    {number:13, playSound:serie13Play},
    {number:14, playSound:serie14Play},
    {number:15, playSound:serie15Play},
    {number:100, playSound:serieLastPlay},
  ];


  const startSession = e => {
    e.preventDefault();
    setSessionHasStarted(true);
    let timeLeft_ = formData.seconds, moveIndex_ = 0, repetitionNbr_ = 1;
    setTimeLeft(timeLeft_);

    const interval = window.setInterval(() => {
      setTimeLeft(timeLeft_);
      if(timeLeft_ === formData.seconds) {
        setMoveIndex(moveIndex_);
        MOVES[moveIndex_].playSound()
        setCurrentImage( MOVES[moveIndex_].img);
      }
      timeLeft_--;
      if(timeLeft_ < 0) {
        if(moveIndex_ === MOVES.length - 1) {
            moveIndex_ = 0;
            repetitionNbr_++;
            if(repetitionNbr_ > formData.repetitionNbr) {
              window.clearInterval(interval);
              setSessionIsOver(true);
              finEntrainementPlay();
            } else {
              setRepetitionNbr(repetitionNbr_);
              window.setTimeout(() => {
                if(repetitionNbr_ === formData.repetitionNbr) {
                  SERIES[SERIES.length-1].playSound();
                } else {
                  SERIES[repetitionNbr_-2].playSound();
                }
              }, 2000);
            }
        } else {
          moveIndex_++;
        }
        timeLeft_ = formData.seconds;
      }
    }, 1000);
  }

  const formDataHandler = e => {
    const {value, name} = e.target;
    setFormData({...formData, [name]: value});
  }
 
  return (
    <div className="App">
      {/* Online status banner */}
      {!isOnline && (
        <div id='is-offline-bandeau'>
          ⚠️ Hors-ligne
        </div>
      )}
      
      {!isOnline ? (
        <Offline />
      ) : (
        <>
          {!sessionHasStarted ? (
            <>
            <h1>Gainage avec Bijou</h1>
            <form onSubmit={startSession}>
              <label htmlFor="secondsInput">Durée</label>
              <input 
              value={formData.seconds}
              name="seconds"
              onChange={formDataHandler} 
              id="secondsInput" 
              type='number' 
              placeholder='Choix de la durée' />
              <label htmlFor="repetitionNbrInput">Nombre de séries</label>
              <input 
              value={formData.repetitionNbr}
              name="repetitionNbr"
              onChange={formDataHandler} 
              id="repetitionNbrInput" 
              type='number' 
              placeholder='Nombre de répétitions' />
              <input type="submit" value="Démarrer" />
            </form>
          </>
          ): !sessionIsOver ? (
            <div className='sessionCtnr'
            >
              <h1>Session {repetitionNbr} / {formData.repetitionNbr}</h1>
              <p className='timer'>{timeLeft}<span>s</span></p>
              <div className='timerSection'>
                <img src={currentImage} alt="" />
                <p className='sessionName'>{MOVES[moveIndex%MOVES.length].name}</p>
              </div>
            </div>
          ) : (
            <div className='sessionCtnr'>
              <h1>Entraînement terminé !</h1>
              <button onClick={() => {setSessionHasStarted(false); setSessionIsOver(false);}}>Recommencer</button>
            </div>
          )}
          
        </>
      )}
      <InstallPrompt />
    </div>
  );
}

export default App
