'use client';
import { useState } from 'react';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';

export default function OnFoot() {
  const [isPlaying, setIsPlaying] = useState(true);

  

  return (
    <div className={styles.stage}>
     <video autoPlay muted loop className={`${styles.videoBg} ${styles.videoFadeIn}`}>
          <source src="/run.mp4" type="video/mp4" />
        </video>
      <AudioPlayer src='/audio/run.mp3' isPlaying={isPlaying} text='Пішки' />
      <AudioPlayer src='/audio/13.mp3' isPlaying={false} text='З Днем' />
      <AudioPlayer src='/audio/132.mp3' isPlaying={false} text='Ти сяєш' />
      <AudioPlayer src='/audio/133.mp3' isPlaying={false} text='Луї' />

      <div className={styles.player}>
      <AudioPlayer src='/audio/фінал.mp3' isPlaying={false} text='Дякую' />  
      </div>
      <div className={styles.birthday}>
      <h2  >З Днем Народження!!!</h2></div>
      <Link href="/" className={styles.linkHome}>
        На карту!
      </Link>
    </div>
  );
}
