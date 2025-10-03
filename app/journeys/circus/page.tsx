'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';

export default function Circus() {
  const [light, setLight] = useState('red');
  const [characterPosition, setCharacterPosition] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowVideo(true);
    }, 17000);
    return () => clearTimeout(timer);
  }, []);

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
    {!showVideo && (
        <video autoPlay muted loop className={`${styles.videoBg} ${styles.videoFadeIn}`}>
          <source src="/airplane.mp4" type="video/mp4" />
        </video>
      )}
      {showVideo && (
        <video autoPlay muted loop className={`${styles.videoBg} ${styles.videoFadeIn}`}>
          <source src="/circ.mp4" type="video/mp4" />
        </video>
      )}
      <AudioPlayer src='/audio/cyrk.mp3' isPlaying={isPlaying} text='Цирк' />
      <AudioPlayer src='/audio/fon.mp3' isPlaying={false} text='Фон' />
      <div className={styles.player}>
      <AudioPlayer src='/audio/ВП вступ.mp3' isPlaying={false} text='Патрон' />
      <AudioPlayer src='/audio/ВП1.mp3' isPlaying={false} text='1' />
      <AudioPlayer src='/audio/ВП2.mp3' isPlaying={false} text='2' />
      <AudioPlayer src='/audio/ВП3.mp3' isPlaying={false} text='3' />
      <AudioPlayer src='/audio/ВП4.mp3' isPlaying={false} text='4' />
      </div>
      {/* <h1>Цирк</h1>       */}
      {/* <div className={styles.trafficLight}>
        <div className={`${styles.light} ${light === 'red' ? styles.red : ''}`}></div>
        <div className={`${styles.light} ${light === 'yellow' ? styles.yellow : ''}`}></div>
        <div className={`${styles.light} ${light === 'green' ? styles.green : ''}`}></div>
      </div> */}
      
      {/* <div className={styles.quiz}>
        <h3>Перевірка знань:</h3>
        <ul>
          <li>Які кольори є на світлофорі і що вони означають?</li>
          <li>Як правильно переходити дорогу?</li>
        </ul>
      </div> */}
      <Link href="/" className={styles.linkHome}>
          на карту!
      </Link>
    </div>
  );
}