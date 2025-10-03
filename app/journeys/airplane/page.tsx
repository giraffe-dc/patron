'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';

export default function Airplane() {
  const [found, setFound] = useState(0);
  const totalPaws = 5;
  const [isPlaying, setIsPlaying] = useState(true);

  const handlePawClick = (e: React.MouseEvent<HTMLDivElement>) => {
    (e.target as HTMLDivElement).style.display = 'none';
    setFound(found + 1);
  };

  return (
    <div className={styles.stage}>
      <video autoPlay muted loop className={styles.videoBg}>
        <source src="/airplane.mp4" type="video/mp4" />
      </video>
      <AudioPlayer src='/audio/air.mp3' isPlaying={isPlaying} text='Літак' />
      <AudioPlayer src='/audio/lapka.mp3' isPlaying={false} text='Лапки' />
      <h1>Подорож на літаку</h1>

      <div className={styles.player}>
      <AudioPlayer src='/audio/літак.mp3' isPlaying={false} text='Патрон' />
      </div>
      <p>Знайдено: {found} / {totalPaws}</p>
      <div className={styles.gameArea}>
        {[...Array(totalPaws)].map((_, i) => (
          <div
            key={i}
            className={styles.paw}
            style={{ top: `${Math.random() * 80 + 10}%`, left: `${Math.random() * 80 + 30}%` }}
            onClick={handlePawClick}
          >
            🐾
          </div>
        ))}
      </div>
      
        <Link href="/" className={styles.linkHome}>
          на карту!
        </Link>
      
    </div>
  );
}
