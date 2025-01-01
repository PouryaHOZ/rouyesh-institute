'use client'
import { useEffect, useRef } from 'react';
import videojs from 'video.js';
import 'video.js/dist/video-js.css';

import Player from 'video.js/dist/types/player';

const VideoPlayer = ({ options, onReady, className }:{ options: object, onReady?:(player: Player)=>void, className?: string }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<Player | null>(null);

  useEffect(() => {
    // Initialize Video.js player when the component mounts
    if(videoRef.current) playerRef.current = videojs(videoRef.current, options, () => {
      if (onReady && playerRef.current) {
        onReady(playerRef.current);
      }
    });

    // Cleanup function to destroy the player on unmount
    return () => {
      if (playerRef.current) {
        playerRef.current.dispose();
      }
    };
  }, [options, onReady]);

  return (
    <div data-vjs-player>
      <video ref={videoRef} className={"video-js vjs-default-skin "+className} />
    </div>
  );
};

export default VideoPlayer;
