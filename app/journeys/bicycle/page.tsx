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

  const handleDragFish = () => {
    if (fishes > 0) {
      setFishes(fishes - 1);
    }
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
      <AudioPlayer src='/audio/rover.mp3' isPlaying={isPlaying} text='Велосипед' />
      <AudioPlayer src='/audio/svitlofor.mp3' isPlaying={false} text='Світлофор' />

      <div className={styles.player}>
      <AudioPlayer src='/audio/ПДР1.mp3' isPlaying={false} text='Патрон' />
      <AudioPlayer src='/audio/ПДР2.mp3' isPlaying={false} text='2' />
      {/* <AudioPlayer src='/audio/ВП2.mp3' isPlaying={false} text='2' />
      <AudioPlayer src='/audio/ВП3.mp3' isPlaying={false} text='3' />
      <AudioPlayer src='/audio/ВП4.mp3' isPlaying={false} text='4' /> */}
      </div>
      
      <div className={styles.trafficLight}>
        <div className={`${styles.light} ${light === 'red' ? styles.red : ''}`}></div>
        <div className={`${styles.light} ${light === 'yellow' ? styles.yellow : ''}`}></div>
        <div className={`${styles.light} ${light === 'green' ? styles.green : ''}`}></div>
      </div>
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
