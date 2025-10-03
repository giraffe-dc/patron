'use client';
import { useState } from 'react';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';
import Image from 'next/image';


const audioImageMap: { [key: string]: string } = {
  '/audio/ВП вступ.mp3': '',
  '/audio/ПБ 1.mp3': '/ПБ1.jpeg',
  '/audio/ПБ 2.mp3': '/ПБ2.jpg',
  '/audio/ПБ 3.mp3': '/ПБ3.jpeg',
  '/audio/ПБ 4.mp3': '/ПБ4.jpeg',
  '/audio/cyrk.mp3': '', // Placeholder
  '/audio/fon.mp3': '', // Placeholder
};

export default function Forest() {
  const [balls, setBalls] = useState(20);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeAudio, setActiveAudio] = useState<string | null>(null);

  const handleDragBall = () => {
    if (balls > 0) {
      setBalls(balls - 1);
    }
  };

  
  const handlePlay = (src: string) => {
    setActiveAudio(src);
  };

  return (
    <div className={styles.stage}>
    <video autoPlay muted loop className={`${styles.videoBg} ${styles.videoFadeIn}`}>
          <source src="/trail.mp4" type="video/mp4" />
        </video>

        {activeAudio && audioImageMap[activeAudio] && (
        <div className={styles.characterImage}>
          <Image src={audioImageMap[activeAudio]} alt="character" width={800} height={500} />
          <div style={{cursor:'pointer'}} onClick={()=>{setActiveAudio(null)}}>x</div>
        </div>
      )}
      <AudioPlayer src='/audio/trail.mp3' isPlaying={isPlaying} text='Ліс' />
      <AudioPlayer src='/audio/babl.mp3' isPlaying={false} text='кульки' />
      <div className={styles.player}>
      <AudioPlayer src='/audio/ПБ 1.mp3' isPlaying={false} text='1' onPlay={handlePlay}/>
      <AudioPlayer src='/audio/ПБ 2.mp3' isPlaying={false} text='2' onPlay={handlePlay}/>
      <AudioPlayer src='/audio/ПБ 3.mp3' isPlaying={false} text='3' onPlay={handlePlay}/>
      <AudioPlayer src='/audio/ПБ 4.mp3' isPlaying={false} text='4' onPlay={handlePlay}/>
      
      </div>
      {/* <h1>Поїзд у лісі</h1>
      <p>Скай: Всі дивіться на екран!</p>
      <div className={styles.quiz}>
        <h3>Міні-вікторина:</h3>
        <ul>
          <li>Чи можна брати сірники? – <strong>Ні!</strong></li>
          <li>Чи можна дзвонити 101 під час пожежі? – <strong>Так!</strong></li>
          <li>Знайшли дивний предмет на землі – чи варто з ним грати? – <strong>Ні!</strong></li>
          <li>Чи потрібно слухати дорослих під час тривоги? – <strong>Так!</strong></li>
        </ul>
      </div> */}
      {/* <p>Допоможи загасити пожежу! Перетягуй кульки з водою у кошик.</p>
      <div className={styles.gameArea} onDrop={handleDragBall} onDragOver={(e) => e.preventDefault()}>
        <p>Залишилось кульок: {balls}</p>
        <div draggable onDragStart={handleDragBall} style={{ fontSize: '2rem', cursor: 'grab' }}>💧</div>
        <div style={{ position: 'absolute', right: '20px', bottom: '20px', fontSize: '3rem' }}>🧺</div>
      </div> */}
      
        <Link href="/" className={styles.linkHome}>
          На карту!
        </Link>
     
    </div>
  );
}
