'use client';
import { useState } from 'react';
import Image from 'next/image';
import styles from './Slider.module.css';

interface SliderProps {
  images: string[];
}

const Slider: React.FC<SliderProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  return (
    <div className={styles.slider}>
      <button onClick={goToPrevious}>&lt;</button>
      <div className={styles.slide}>
        <Image src={images[currentIndex]} alt="slide" width={500} height={800} />
      </div>
      <button onClick={goToNext}>&gt;</button>
    </div>
  );
};

export default Slider;
