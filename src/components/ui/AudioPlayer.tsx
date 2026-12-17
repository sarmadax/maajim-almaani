"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { forwardRef, HTMLAttributes } from "react";
import { clsx } from "clsx";
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Maximize2, Minimize2, Loader2 } from "lucide-react";

interface AudioPlayerProps extends HTMLAttributes<HTMLDivElement> {
  src: string;
  title?: string;
  description?: string;
  duration?: string;
  thumbnail?: string;
  autoPlay?: boolean;
  onEnded?: () => void;
  onPlay?: () => void;
  onPause?: () => void;
}

export const AudioPlayer = forwardRef<HTMLDivElement, AudioPlayerProps>(
  ({
    className,
    src,
    title,
    description,
    duration,
    thumbnail,
    autoPlay = false,
    onEnded,
    onPlay,
    onPause,
    children,
    ...props
  }, ref) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [totalDuration, setTotalDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [showFullPlayer, setShowFullPlayer] = useState(false);
    const [playbackRate, setPlaybackRate] = useState(1);
    
    const audioRef = useRef<HTMLAudioElement>(null);
    const progressRef = useRef<HTMLInputElement>(null);

    const formatTime = (seconds: number) => {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    const handlePlayPause = useCallback(() => {
      if (!audioRef.current) return;
      
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
        onPause?.();
      } else {
        audioRef.current.play().catch(console.error);
        setIsPlaying(true);
        onPlay?.();
      }
    }, [isPlaying, onPlay, onPause]);

    const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      if (!audioRef.current) return;
      const newTime = parseFloat(e.target.value);
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }, []);

    const handleVolumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      if (!audioRef.current) return;
      const newVolume = parseFloat(e.target.value);
      audioRef.current.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }, []);

    const handleSkip = useCallback((seconds: number) => {
      if (!audioRef.current) return;
      audioRef.current.currentTime = Math.max(0, Math.min(totalDuration, audioRef.current.currentTime + seconds));
    }, [totalDuration]);

    const handleRateChange = useCallback((rate: number) => {
      if (!audioRef.current) return;
      audioRef.current.playbackRate = rate;
      setPlaybackRate(rate);
    }, []);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
      if (!audioRef.current) return;
      
      switch (e.code) {
        case "Space":
          e.preventDefault();
          handlePlayPause();
          break;
        case "ArrowLeft":
          e.preventDefault();
          handleSkip(-10);
          break;
        case "ArrowRight":
          e.preventDefault();
          handleSkip(10);
          break;
        case "ArrowUp":
          e.preventDefault();
          handleVolumeChange({ target: { value: Math.min(1, volume + 0.1) } } as any);
          break;
        case "ArrowDown":
          e.preventDefault();
          handleVolumeChange({ target: { value: Math.max(0, volume - 0.1) } } as any);
          break;
        case "KeyM":
          setIsMuted(!isMuted);
          if (audioRef.current) audioRef.current.muted = !isMuted;
          break;
      }
    }, [handlePlayPause, handleSkip, handleVolumeChange, volume, isMuted]);

    useEffect(() => {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }, [handleKeyDown]);

    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;

      const handleLoadedMetadata = () => {
        setTotalDuration(audio.duration);
        setIsLoading(false);
      };

      const handleTimeUpdate = () => {
        setCurrentTime(audio.currentTime);
      };

      const handleEnded = () => {
        setIsPlaying(false);
        setCurrentTime(0);
        onEnded?.();
      };

      const handleWaiting = () => setIsLoading(true);
      const handleCanPlay = () => setIsLoading(false);

      audio.addEventListener("loadedmetadata", handleLoadedMetadata);
      audio.addEventListener("timeupdate", handleTimeUpdate);
      audio.addEventListener("ended", handleEnded);
      audio.addEventListener("waiting", handleWaiting);
      audio.addEventListener("canplay", handleCanPlay);

      if (autoPlay) {
        audio.play().catch(console.error);
        setIsPlaying(true);
      }

      return () => {
        audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
        audio.removeEventListener("timeupdate", handleTimeUpdate);
        audio.removeEventListener("ended", handleEnded);
        audio.removeEventListener("waiting", handleWaiting);
        audio.removeEventListener("canplay", handleCanPlay);
      };
    }, [autoPlay, onEnded]);

    const progress = totalDuration > 0 ? (currentTime / totalDuration) * 100 : 0;

    return (
      <div
        ref={ref}
        className={clsx("audio-player w-full", className)}
        {...props}
      >
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          crossOrigin="anonymous"
        />

        {/* Compact Player */}
        <div className="flex items-center gap-4">
          {thumbnail && (
            <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 bg-bg-surface">
              <img src={thumbnail} alt="" className="w-full h-full object-cover" loading="lazy" />
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            {title && (
              <h4 className="font-medium text-text-main truncate arabic-text">{title}</h4>
            )}
            {description && (
              <p className="text-sm text-text-muted truncate arabic-text">{description}</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleSkip(-10)}
              className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong"
              aria-label="تقديم 10 ثواني"
            >
              <SkipBack className="h-5 w-5" />
            </button>

            <button
              onClick={handlePlayPause}
              disabled={isLoading}
              className="btn-icon glass-strong bg-primary text-white hover:bg-accent"
              aria-label={isPlaying ? "إيقاف مؤقت" : "تشغيل"}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="h-5 w-5" />
              )}
            </button>

            <button
              onClick={() => handleSkip(10)}
              className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong"
              aria-label="تقديم 10 ثواني"
            >
              <SkipForward className="h-5 w-5" />
            </button>

            <div className="hidden sm:flex items-center gap-1.5 ml-2">
              <span className="text-xs text-text-muted font-mono arabic-text">
                {formatTime(currentTime)} / {formatTime(totalDuration || parseFloat(duration || "0") || 0)}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3">
          <input
            ref={progressRef}
            type="range"
            min="0"
            max={totalDuration || 100}
            value={currentTime}
            onChange={handleSeek}
            className="audio-player-progress w-full"
            aria-label="تقدم التشغيل"
            disabled={isLoading}
          />
        </div>

        {/* Full Player Controls */}
        <div className="mt-3 flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong"
              aria-label={isMuted ? "إلغاء كتم الصوت" : "كتم الصوت"}
            >
              {isMuted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="audio-player-progress w-24"
              aria-label="مستوى الصوت"
            />
          </div>

          <div className="flex items-center gap-1 ml-auto">
            <span className="text-xs text-text-muted">السرعة:</span>
            <select
              value={playbackRate}
              onChange={(e) => handleRateChange(parseFloat(e.target.value))}
              className="input-glass py-1 px-2 text-xs min-w-0"
              aria-label="سرعة التشغيل"
            >
              {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
                <option key={rate} value={rate}>{rate}x</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowFullPlayer(!showFullPlayer)}
            className="btn-icon glass text-text-muted hover:text-text-main hover:glass-strong ml-2"
            aria-label={showFullPlayer ? "تصغير المشغل" : "تكبير المشغل"}
          >
            {showFullPlayer ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
          </button>
        </div>
      </div>
    );
  }
);

AudioPlayer.displayName = "AudioPlayer";