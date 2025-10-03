'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';

const audioImageMap: { [key: string]: string } = {
  '/audio/ВП вступ.mp3': '',
  '/audio/ВП1.mp3': '/ВП1.jpeg',
  '/audio/ВП2.mp3': '/ВП2.jpeg',
  '/audio/ВП3.mp3': '/ВП3.jpeg',
  '/audio/ВП4.mp3': '/ВП4.jpeg',
  '/audio/cyrk.mp3': '', // Placeholder
  '/audio/fon.mp3': '', // Placeholder
};

export default function Circus() {
  const [light, setLight] = useState('red');
  const [characterPosition, setCharacterPosition] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const [activeAudio, setActiveAudio] = useState<string | null>(null);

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

  const handlePlay = (src: string) => {
    setActiveAudio(src);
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
      {activeAudio && audioImageMap[activeAudio] && (
        <div className={styles.characterImage}>
          <Image src={audioImageMap[activeAudio]} alt="character" width={800} height={500} />
          <div style={{cursor:'pointer'}} onClick={()=>{setActiveAudio(null)}}>x</div>
        </div>
      )}
      <AudioPlayer src='/audio/cyrk.mp3' isPlaying={isPlaying} onPlay={handlePlay} text='Цирк' />
      <AudioPlayer src='/audio/fon.mp3' isPlaying={false} onPlay={handlePlay} text='Фон' />
      <div className={styles.player}>
        <AudioPlayer src='/audio/ВП вступ.mp3' isPlaying={false} onPlay={handlePlay}  text='Вступ'/>
        <AudioPlayer src='/audio/ВП1.mp3' isPlaying={false} onPlay={handlePlay} text='1'/>
        <AudioPlayer src='/audio/ВП2.mp3' isPlaying={false} onPlay={handlePlay} text='2'/>
        <AudioPlayer src='/audio/ВП3.mp3' isPlaying={false} onPlay={handlePlay} text='3'/>
        <AudioPlayer src='/audio/ВП4.mp3' isPlaying={false} onPlay={handlePlay} text='4'/>      
      </div>
      <Link href="/" className={styles.linkHome}>
        на карту!
      </Link>
    </div>
  );
}
