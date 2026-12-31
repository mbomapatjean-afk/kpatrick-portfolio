"use client";

import { useRef, useState } from "react";
import Image from "next/image";

export function VideoIntro() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;

    if (ended) {
      video.currentTime = 0;
      setEnded(false);
    }

    setStarted(true);

    const attempt = video.play();
    if (attempt) {
      void attempt.catch(() => {});
    }
  };

  const showCover = !started || ended;

  return (
    <div className="video-showcase__frame">
      <video
        ref={videoRef}
        controls={started}
        preload="metadata"
        playsInline
        width={1280}
        height={720}
        poster="/media/short_introduction-poster.jpg"
        aria-label="Présentation vidéo de Kouadio Patrick Konan"
        onEnded={() => setEnded(true)}
      >
        <source src="/media/short_introduction.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {showCover ? (
        <button
          type="button"
          className="video-showcase__cover"
          onClick={play}
          aria-label={ended ? "Replay video introduction" : "Play video introduction"}
        >
          <span className="video-showcase__cover-photo" aria-hidden="true">
            <Image
              src="/images/patrick-konan.jpg"
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 520px"
              className="video-showcase__cover-img"
            />
          </span>
          <span className="video-showcase__cover-body">
            <span className="video-showcase__cover-kicker">
              <span className="video-showcase__cover-dot" />
              Press play
            </span>
            <span className="video-showcase__cover-title">
              More than <span>code.</span>
            </span>
            <span className="video-showcase__cover-copy">
              A short introduction to my path, my process, and the way I approach
              building software.
            </span>
            <span className="video-showcase__cover-action">
              <span className="video-showcase__play" aria-hidden="true">
                <span className="video-showcase__play-icon" />
              </span>
              <span>{ended ? "Replay video" : "Watch video"}</span>
            </span>
          </span>
        </button>
      ) : null}
    </div>
  );
}
