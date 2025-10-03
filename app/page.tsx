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
      
        <div className={styles.curvedTitle}>
          <svg viewBox="0 0 500 150">
            <path id="curve" fill="transparent" d="M25,150 A200,100 0 0,1 475,150" />
            <text className={styles.curvedText}>
              <textPath href="#curve" startOffset="50%" textAnchor="middle">
                Подорож із Патроном
              </textPath>
            </text>
          </svg>
        </div>
        <Link href="/journeys/airplane" className={styles.link}>          
        </Link>
        <Link href="/journeys/circus" className={styles.link + ' ' + styles.circus}>          
        </Link>
        <Link href="/journeys/forest" className={styles.link + ' ' + styles.trail}>          
        </Link>
        <Link href="/journeys/bicycle" className={styles.link + ' ' + styles.bicycle}>          
        </Link>
        <Link href="/journeys/car" className={styles.link + ' ' + styles.car}>          
        </Link>
        <Link href="/journeys/on_foot" className={styles.link + ' ' + styles.foot}>          
        </Link>
      </div>
      <div className={styles.player}>
      <AudioPlayer src='/audio/вступ.mp3' isPlaying={false} text='Вступ' />
      
      </div>
    </div>
  );
}
