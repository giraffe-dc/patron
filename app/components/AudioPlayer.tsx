'use client';
import { useState, useEffect, useRef } from 'react';

interface AudioPlayerProps {
  src: string;
  isPlaying: boolean;
  onPlay?: (src: string) => void;
  text:string
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, isPlaying: isPlayingProp, onPlay,text }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlayingProp) {
        audioRef.current.play().catch(error => console.error("Audio play failed:", error));
        setIsPlaying(true);
      } else {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, [isPlayingProp]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
        audio.src = src;
        if(isPlayingProp) {
            audio.play().catch(error => console.error("Audio play failed:", error));
            setIsPlaying(true);
        }

        const setAudioData = () => {
            setDuration(audio.duration);
            setCurrentTime(audio.currentTime);
        }

        const setAudioTime = () => setCurrentTime(audio.currentTime);

        audio.addEventListener('loadeddata', setAudioData);
        audio.addEventListener('timeupdate', setAudioTime);

        return () => {
            audio.removeEventListener('loadeddata', setAudioData);
            audio.removeEventListener('timeupdate', setAudioTime);
        }
    }
  }, [src, isPlayingProp]);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().catch(error => console.error("Audio play failed:", error));
        setIsPlaying(true);
        if (onPlay) {
          onPlay(src);
        }
      }
    }
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if(audioRef.current) {
        const time = Number(e.target.value);
        audioRef.current.currentTime = time;
        setCurrentTime(time);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  }

  return (
    <div>
      <audio ref={audioRef} src={src} />
      <button onClick={togglePlayPause}>{text}</button>
      <input 
        type="range" 
        value={currentTime}
        max={duration || 0}
        onChange={handleTimeChange}
      />
      {/* <div>
        <span>{formatTime(currentTime)}</span> / <span>{formatTime(duration)}</span>
      </div> */}
    </div>
  );
};

export default AudioPlayer;