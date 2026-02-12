import { useEffect, useRef } from 'react';
import { ICameraVideoTrack, IRemoteVideoTrack } from 'agora-rtc-sdk-ng';

interface VideoPlayerProps {
  videoTrack: ICameraVideoTrack | IRemoteVideoTrack | null;
  className?: string;
  style?: React.CSSProperties;
}

export const VideoPlayer = ({ videoTrack, className = '', style }: VideoPlayerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!videoTrack || !containerRef.current) return;

    // Play the video track in the container
    videoTrack.play(containerRef.current);

    return () => {
      // Stop playing when component unmounts
      videoTrack.stop();
    };
  }, [videoTrack]);

  return (
    <div 
      ref={containerRef} 
      className={className}
      style={{ 
        width: '100%', 
        height: '100%', 
        backgroundColor: '#000',
        ...style 
      }}
    />
  );
};