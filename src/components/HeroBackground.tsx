import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type HeroBackgroundProps = {
  src: string;
  poster: string;
  posterAlt: string;
};

export default function HeroBackground({ src, poster, posterAlt }: HeroBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const respectPreference = () => {
      setAutoplay(!preference.matches);
      if (preference.matches) {
        videoRef.current?.pause();
      } else {
        void videoRef.current?.play().catch(() => setPlaying(false));
      }
    };

    respectPreference();
    preference.addEventListener("change", respectPreference);
    return () => preference.removeEventListener("change", respectPreference);
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <>
      <img
        src={poster}
        alt={posterAlt}
        width={1600}
        height={1200}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <video
        ref={videoRef}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        autoPlay={autoplay}
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster}
        aria-hidden="true"
        onCanPlay={(event) => {
          setReady(true);
          setPlaying(!event.currentTarget.paused);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      {mounted && (
        <button
          type="button"
          onClick={togglePlayback}
          className="absolute bottom-6 right-6 z-10 flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-2 text-xs font-semibold text-foreground-soft backdrop-blur-md transition hover:border-primary/40 hover:text-foreground"
          aria-label={playing ? "Pause background video" : "Play background video"}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          <span className="hidden sm:inline">{playing ? "Pause video" : "Play video"}</span>
        </button>
      )}
    </>
  );
}
