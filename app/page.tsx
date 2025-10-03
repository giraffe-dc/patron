'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from './page.module.css';
import AudioPlayer from './components/AudioPlayer';
import Link from 'next/link';

export default function Introduction() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className={styles.stage}>
      <AudioPlayer src='/audio/patronActive.mp3' isPlaying={false} text='Руханка' />
      <Image src='/main.jpeg' alt='Logo' fill className={styles.mainFon} />
      <div className={styles.overlay}>
        <h1>Подорож із Патроном</h1>
        <Link href="/journeys/airplane" className={styles.link}>          
        </Link>
        <Link href="/journeys/circus" className={styles.link + ' ' + styles.circus}>          
        </Link>
        <Link href="/journeys/forest" className={styles.link + ' ' + styles.trail}>          
        </Link>
        <Link href="/journeys/bicycle" className={styles.link + ' ' + styles.bicycle}>          
        </Link>
      </div>
      <div className={styles.player}>
      <AudioPlayer src='/audio/вступ.mp3' isPlaying={false} text='Вступ' />
      
      </div>
    </div>
  );
}
