'use client';
import { useEffect, useState } from 'react';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';

export default function Bicycle() {
  const [fishes, setFishes] = useState(5);
  const [isPlaying, setIsPlaying] = useState(true);
  const [light, setLight] = useState('red');
  const [characterPosition, setCharacterPosition] = useState(0);
  const [isLight, setIsLight] = useState(false);


  const handleDragFish = () => {
    if (fishes > 0) {
      setFishes(fishes - 1);
    }
  };

  const handleLightClick = () => {
    setIsLight(!isLight);
  };


    useEffect(() => {
      const interval = setInterval(() => {
        const colors = ['red', 'yellow', 'green'];
        setLight(colors[Math.floor(Math.random() * colors.length)]);
      }, 2000);
      return () => {
        clearInterval(interval);
      };
    }, []);
  
    const handleGameClick = () => {
      if (light === 'green') {
        setCharacterPosition(characterPosition + 50);
      } else if (light === 'red') {
        setCharacterPosition(0);
        alert('Червоне світло! Треба стояти!');
      }
    };
  

  return (
    <div className={styles.stage}>
    <video autoPlay muted loop className={`${styles.videoBg} ${styles.videoFadeIn}`}>
          <source src="/bicycle.mp4" type="video/mp4" />
        </video>
      <AudioPlayer src='/audio/rover.mp3' isPlaying={isPlaying} text='Велосипед' />
      <AudioPlayer src='/audio/svitlofor.mp3' isPlaying={false} text='Світлофор' onPlay={handleLightClick}/>

      <div className={styles.player}>
      <AudioPlayer src='/audio/ПДР1.mp3' isPlaying={false} text='Патрон' />
      <AudioPlayer src='/audio/ПДР2.mp3' isPlaying={false} text='2' />
      </div>
      {isLight && (
      <div className={styles.trafficLight}>
        <div className={`${styles.light} ${light === 'red' ? styles.red : ''}`}></div>
        <div className={`${styles.light} ${light === 'yellow' ? styles.yellow : ''}`}></div>
        <div className={`${styles.light} ${light === 'green' ? styles.green : ''}`}></div>
      </div>)}
      {/* <p>Злови рибку! Перетягуй рибок з кошика у відро.</p>
      <div className={styles.gameArea}>
        <p>Залишилось рибок: {fishes}</p>
        <div draggable onDragStart={handleDragFish} style={{ fontSize: '2rem', cursor: 'grab' }}>🐟</div>
        <div style={{ position: 'absolute', right: '20px', bottom: '20px', fontSize: '3rem' }}>🪣</div>
      </div> */}
     
        <Link href="/" className={styles.linkHome}>
          На карту!
        </Link>
      
    </div>
  );
}
