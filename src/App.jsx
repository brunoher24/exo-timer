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

function App() {
  
  const isOnline = useOnlineStatus();
  const [sessionHasStarted, setSessionHasStarted] = useState(false);
  const [sessionIsOver, setSessionIsOver] = useState(false);

  const [formData, setFormData] = useState({seconds: 30, repetitionNbr: 5});
  const [moveIndex, setMoveIndex] = useState(0);
  const [repetitionNbr, setRepetitionNbr] = useState(1);
  const [timeLeft, setTimeLeft] = useState(0);

  const [brasDroitPlay] = useSound(brasDroit, {volume: 1});
  const [brasGauchePlay] = useSound(brasGauche, {volume: 1});
  const [lesDeuxBrasPlay] = useSound(lesDeuxBras, {volume: 1});
  const [finEntrainementPlay] = useSound(finEntrainement, {volume: 1})

  const MOVES = [
    {name:"Bras droit", playSound:brasDroitPlay}, 
    {name:"Bras gauche", playSound:brasGauchePlay}, 
    {name:"Les deux bras", playSound:lesDeuxBrasPlay}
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
              <div className='timerSection'>
                <p className='timer'>{timeLeft}</p>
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
