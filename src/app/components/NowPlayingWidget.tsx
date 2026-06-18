import { useEffect, useRef, useState } from "react";
import { Play, Pause, BarChart3, Volume2, VolumeX, Plus, Minus } from "lucide-react";

export function NowPlayingWidget() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // Initialize at 0:00
  const [duration, setDuration] = useState(0); // Initialize at 0:00
  const [volume, setVolume] = useState(50);
  const [isMuted, setIsMuted] = useState(false);
  const [isHoveringVolume, setIsHoveringVolume] = useState(false);
  const [isApiReady, setIsApiReady] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const playerRef = useRef<any>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Initialize YouTube API player
  useEffect(() => {
    // 1. Inject script tag if not present
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }

    // 2. Poll for YT global and bind to the existing iframe
    let player: any;
    const interval = setInterval(() => {
      if (window.YT && window.YT.Player) {
        const iframeElement = document.getElementById("youtube-hidden-player");
        if (iframeElement) {
          clearInterval(interval);
          player = new window.YT.Player("youtube-hidden-player", {
            events: {
              onReady: (event: any) => {
                playerRef.current = event.target;
                event.target.setVolume(volume);
                const dur = event.target.getDuration();
                if (dur && dur > 0) setDuration(dur);
                setIsApiReady(true);
                
                // Attempt autoplay
                try {
                  event.target.playVideo();
                } catch (err) {
                  console.warn("Autoplay blocked by browser policy: ", err);
                }
              },
              onStateChange: (event: any) => {
                if (event.data === 1) {
                  setIsPlaying(true);
                } else {
                  setIsPlaying(false);
                }
              },
            },
          });
        }
      }
    }, 100);

    return () => {
      clearInterval(interval);
      if (player && typeof player.destroy === "function") {
        try {
          player.destroy();
        } catch (e) {
          console.error("Error destroying YT player", e);
        }
      }
    };
  }, []);

  // Update track progress times while playing
  useEffect(() => {
    let timer: any;
    if (isPlaying && playerRef.current && typeof playerRef.current.getCurrentTime === "function") {
      timer = setInterval(() => {
        const curr = playerRef.current.getCurrentTime();
        const dur = playerRef.current.getDuration();
        if (typeof curr === "number") setCurrentTime(curr);
        if (typeof dur === "number" && dur > 0) setDuration(dur);
      }, 250);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const togglePlay = () => {
    if (!playerRef.current || !isApiReady) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!playerRef.current || !isApiReady) return;
    if (isMuted) {
      playerRef.current.unMute();
      setIsMuted(false);
      playerRef.current.setVolume(volume);
    } else {
      playerRef.current.mute();
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setVolume(val);
    if (playerRef.current && typeof playerRef.current.setVolume === "function") {
      playerRef.current.setVolume(val);
    }
    if (val === 0) {
      setIsMuted(true);
      if (playerRef.current && typeof playerRef.current.mute === "function") {
        playerRef.current.mute();
      }
    } else {
      setIsMuted(false);
      if (playerRef.current && typeof playerRef.current.unMute === "function") {
        playerRef.current.unMute();
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!playerRef.current || !progressBarRef.current || duration <= 0) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(clickX / rect.width, 1));
    const newTime = percentage * duration;
    playerRef.current.seekTo(newTime, true);
    setCurrentTime(newTime);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <>
      {/* Hidden YouTube Iframe Placeholder (Static element to prevent handshake warnings & timeouts) */}
      <iframe
        id="youtube-hidden-player"
        src={`https://www.youtube.com/embed/BfL2DGcNpBA?enablejsapi=1&controls=0&disablekb=1&fs=0&rel=0&modestbranding=1&loop=1&playlist=BfL2DGcNpBA&origin=${encodeURIComponent(window.location.origin)}`}
        allow="autoplay; compute-pressure"
        style={{
          position: "absolute",
          width: "1px",
          height: "1px",
          padding: "0",
          margin: "-1px",
          overflow: "hidden",
          clip: "rect(0, 0, 0, 0)",
          border: "0",
          pointerEvents: "none",
          opacity: "0",
        }}
        title="Hidden Audio Player"
      />

      {/* Now Playing Widget Container */}
      <div
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 md:bottom-8 md:right-10 z-20 pointer-events-auto group"
        style={{ fontFamily: "'Raleway', sans-serif" }}
      >
        <div
          className={`
            backdrop-blur-md bg-[#14113a]/85 shadow-[0_0_20px_rgba(212,175,80,0.15)] 
            border border-[#d4af50]/20 hover:border-[#d4af50]/40 hover:shadow-[0_0_25px_rgba(212,175,80,0.25)] 
            transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center relative overflow-hidden
            ${isMinimized ? "w-[52px] h-[52px] rounded-xl p-1" : "w-[288px] h-[66px] rounded-2xl p-2.5 pr-4"}
          `}
        >
          {/* Play/Pause/Visualizer Ghibli Gold Button */}
          <button
            onClick={togglePlay}
            className={`
              h-11 w-11 bg-[#d4af50] flex items-center justify-center text-[#07061a] shrink-0 
              hover:bg-[#c5a143] transition-all active:scale-95 focus:outline-none cursor-pointer 
              shadow-[0_0_10px_rgba(212,175,80,0.2)]
              ${isMinimized ? "rounded-lg" : "rounded-xl"}
            `}
            style={{ transition: "border-radius 0.5s ease" }}
            title={isPlaying ? "Pause Song" : "Play Song"}
          >
            {isPlaying ? (
              <div className="flex items-end gap-[3px] h-4">
                <span className="w-[3px] bg-[#07061a] rounded-full animate-bar1" />
                <span className="w-[3px] bg-[#07061a] rounded-full animate-bar2" />
                <span className="w-[3px] bg-[#07061a] rounded-full animate-bar3" />
              </div>
            ) : (
              <Play size={18} fill="currentColor" className="ml-[2px]" />
            )}
          </button>

          {/* Track Info & Progress Column (Fades and shifts horizontally) */}
          <div
            className={`
              flex-1 min-w-0 flex flex-col gap-1.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
              ${isMinimized ? "opacity-0 translate-x-4 pointer-events-none w-0 scale-95" : "opacity-100 translate-x-0 w-[210px] ml-3"}
            `}
          >
            {/* Title, Artist, Volume Controls & Minimize Button */}
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-xs font-semibold text-[#f5f0e8] truncate leading-none">
                Merry go round
              </span>
              
              <div className="flex items-center gap-1.5 shrink-0">
                {/* Sound Settings volume slider */}
                <div 
                  className="flex items-center gap-1 relative"
                  onMouseEnter={() => setIsHoveringVolume(true)}
                  onMouseLeave={() => setIsHoveringVolume(false)}
                >
                  <div 
                    className={`flex items-center overflow-hidden transition-all duration-300 ${isHoveringVolume ? "w-14 opacity-100" : "w-0 opacity-0"}`}
                  >
                    <input 
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="w-12 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#d4af50] hover:bg-white/30 transition-colors"
                      style={{ outline: "none" }}
                      title={`Volume: ${volume}%`}
                    />
                  </div>
                  
                  <button 
                    onClick={toggleMute}
                    className="text-[#a49fd4] hover:text-[#d4af50] transition-colors p-0.5 cursor-pointer"
                    title={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted || volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
                  </button>
                </div>

                {/* Minimize Button */}
                <button 
                  onClick={() => setIsMinimized(true)}
                  className="text-[#a49fd4] hover:text-[#d4af50] transition-colors p-0.5 cursor-pointer ml-0.5 border-l border-white/10 pl-1.5"
                  title="Minimize player"
                >
                  <Minus size={13} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* Clickable Progress Bar */}
            <div
              ref={progressBarRef}
              onClick={handleProgressClick}
              className="h-1 rounded-full bg-white/10 cursor-pointer relative group/progress flex items-center"
              title="Seek playback"
            >
              <div
                className="h-full rounded-full bg-[#d4af50] transition-all duration-100 relative shadow-[0_0_8px_rgba(212,175,80,0.5)]"
                style={{ width: `${progressPercent}%` }}
              >
                {/* Progress hover thumb */}
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#f5f0e8] scale-0 group-hover/progress:scale-125 transition-transform shadow" />
              </div>
            </div>

            {/* Times */}
            <div className="flex items-center justify-between text-[10px] text-[#a49fd4] font-medium leading-none select-none">
              <span>{formatTime(currentTime)}</span>
              <span>-{formatTime(duration - currentTime)}</span>
            </div>
          </div>

          {/* Plus expand overlay button (visible only in minimized state on hover) */}
          <button
            onClick={() => setIsMinimized(false)}
            className={`
              absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-[#14113a] border border-[#d4af50]/50 
              flex items-center justify-center text-[#d4af50] hover:bg-[#d4af50] hover:text-[#07061a] 
              transition-all cursor-pointer shadow-sm
              ${isMinimized ? "opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100" : "opacity-0 pointer-events-none"}
            `}
            style={{ transition: "opacity 0.3s ease, transform 0.3s ease" }}
            title="Expand Player"
          >
            <Plus size={8} strokeWidth={3.5} />
          </button>
        </div>
      </div>
    </>
  );
}
