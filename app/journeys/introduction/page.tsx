'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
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
          Почати подорож!
        </Link>
      </div>
    </div>
  );
}
