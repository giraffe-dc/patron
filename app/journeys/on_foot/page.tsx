'use client';
import { useState } from 'react';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';

export default function OnFoot() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className={styles.stage}>
      <AudioPlayer src='/Express_Journey_Track_6_On_Foot.mp3' isPlaying={isPlaying} text='Пішки' />
      <h1>Пішки</h1>
      <h2 style={{ fontSize: '3rem', color: '#ff6347' }}>З Днем Народження!!!</h2>
      <p>Патрон: Дякую, друзі!!!</p>
      <Link href="/journeys/dance" className={styles.link}>
        До танців!
      </Link>
    </div>
  );
}
