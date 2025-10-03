'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';

export default function Dance() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className={styles.stage}>
      <AudioPlayer src='/Rukhanka_Patrona.mp3' isPlaying={isPlaying} text='Танцювання' />
      <h1>Танцювальна місія</h1>
      <p>Фінальна активність: інтерактивний танець, де діти повторюють анімовані рухи під веселу музику.</p>
      <div className={styles.danceFloor}>
        <Image src={'/patron.png'} alt='Patron' width={150} height={150} />
        <Image src="/skye.png" alt="Skye" width={150} height={150} />
      </div>
      <Link href="/" className={styles.link}>
        Завершити
      </Link>
    </div>
  );
}
