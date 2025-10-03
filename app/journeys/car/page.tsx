'use client';
import { useState } from 'react';
import styles from '../../page.module.css';
import AudioPlayer from '../../components/AudioPlayer';
import Link from 'next/link';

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
      <AudioPlayer src='/Express_Journey_Track_5_Car.mp3' isPlaying={isPlaying} text='Автомобіль' />
      <h1>Автомобіль</h1>
      <h3>Мінна небезпека</h3>
      <p>Патрон показує картки на екрані. Визнач, безпечно чи небезпечно.</p>
      <div className={styles.items}>
        {items.map((item, index) => (
          <div key={index} className={styles.item} onClick={() => handleItemClick(item.safe)}>
            {item.name}
          </div>
        ))}
      </div>
      <hr style={{ margin: '2rem 0' }} />
      <h3>Перша допомога</h3>
      <p>Збери аптечку! Перетягни правильні предмети.</p>
      <div className={styles.items}>
        {['іграшка', "м'яч", 'бинт', 'пластир', 'йод', 'вода'].map((item, index) => (
          <div key={index} draggable onDragStart={() => handleDragToFirstAid(item)} className={styles.item}>
            {item}
          </div>
        ))}
      </div>
      <div className={styles.gameArea} style={{ height: '150px' }}>
        <h4>Аптечка:</h4>
        <p>{firstAidKit.join(', ')}</p>
      </div>
      {firstAidKit.length === firstAidItems.length && (
        <Link href="/journeys/on_foot" className={styles.link}>
          Далі
        </Link>
      )}
    </div>
  );
}
