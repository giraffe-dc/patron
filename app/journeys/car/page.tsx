'use client';
import { useState } from 'react';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';
import Slider from '../../components/Slider';
import Image from 'next/image';

export default function Car() {
  const items = [
    { name: 'іграшка', safe: true },
    { name: 'книга', safe: true },
    { name: 'телефон', safe: true },
    { name: 'коробка з черепом', safe: false },
    { name: 'снаряд', safe: false },
    { name: 'дріт', safe: false },
  ];

  const [firstAidKit, setFirstAidKit] = useState<string[]>([]);
  const firstAidItems = ['бинт', 'пластир', 'йод', 'вода'];
  const [isPlaying, setIsPlaying] = useState(true);
  const [isBomb, setIsBomb] = useState(false);
  const [isApt, setIsApt] = useState(false);

  const slider1Images = ['/games.jpg', '/boocks.jpg', '/phone.jpg', '/box.jpg', '/bomb.jpg', '/drit.jpg'];
  

  const handleItemClick = (safe: boolean) => {
    if (safe) {
      alert('Правильно, це безпечний предмет!');
    } else {
      alert('Обережно! Це небезпечно!');
    }
  };

  const handleDragToFirstAid = (item: string) => {
    if (firstAidItems.includes(item) && !firstAidKit.includes(item)) {
      setFirstAidKit([...firstAidKit, item]);
    }
  };

  return (
    <div className={styles.stage}>
     <video autoPlay muted loop className={`${styles.videoBg} ${styles.videoFadeIn}`}>
          <source src="/car.mp4" type="video/mp4" />
        </video>
      <AudioPlayer src='/audio/avto.mp3' isPlaying={isPlaying} text='Автомобіль' />
      <AudioPlayer src='/audio/11ss.mp3' isPlaying={false} text='Небезпека' onPlay={()=>{setIsBomb(!isBomb)}}/>
      <AudioPlayer src='/audio/11.mp3' isPlaying={false} text='Аптечка' onPlay={()=>{setIsApt(!isApt)}} />
      
      {isBomb && (
      <div className={styles.dancer}>
      
      <Slider images={slider1Images} />
      
      </div>)}
      {isApt && (
      <Image src={'/aptechka.jpg'} width={500} height={800} alt='Аптечка'/>)}
      
      
        <Link href="/" className={styles.linkHome}>
          На карту!
        </Link>
      
    </div>
  );
}