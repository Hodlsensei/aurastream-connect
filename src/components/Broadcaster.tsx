import { useEffect, useState } from 'react';
import { Mic, MicOff, Video, VideoOff, Users, X, Radio } from 'lucide-react';
import { useAgora } from '@/hooks/useAgora';
import { VideoPlayer } from '@/components/VideoPlayer';
import { toast } from 'sonner';

interface BroadcasterProps {
  agoraCredentials: {
    appId: string;
    channel: string;
    token: string;
    uid: number;
  };
  onEndStream: () => void;
}

export const Broadcaster = ({ agoraCredentials, onEndStream }: BroadcasterProps) => {
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [viewerCount, setViewerCount] = useState(0);

  const {
    localVideoTrack,
    localAudioTrack,
    remoteUsers,
    isJoined,
    isPublishing,
    joinChannel,
    leaveChannel,
    startPublishing,
    stopPublishing,
    toggleMicrophone,
    toggleCamera,
  } = useAgora({
    appId: agoraCredentials.appId,
    channel: agoraCredentials.channel,
    token: agoraCredentials.token,
    uid: agoraCredentials.uid,
  });

  useEffect(() => {
    const init = async () => {
      try {
        await joinChannel('host');
        await startPublishing();
        toast.success('You are now live!');
      } catch (error) {
        console.error('Failed to start broadcasting:', error);
        toast.error('Failed to start stream');
      }
    };

    init();

    return () => {
      leaveChannel();
    };
  }, []);

  const handleToggleMic = async () => {
    await toggleMicrophone();
    setIsAudioEnabled(!isAudioEnabled);
  };

  const handleToggleCamera = async () => {
    await toggleCamera();
    setIsVideoEnabled(!isVideoEnabled);
  };

  const handleEndStream = async () => {
    try {
      await stopPublishing();
      await leaveChannel();
      onEndStream();
      toast.success('Stream ended');
    } catch (error) {
      console.error('Failed to end stream:', error);
      toast.error('Failed to end stream');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-background">
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-live/90 to-live/70 px-3 py-1.5">
              <Radio className="h-4 w-4 text-white animate-pulse" />
              <span className="text-sm font-bold text-white">LIVE</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{viewerCount} viewers</span>
            </div>
          </div>

          <button
            onClick={handleEndStream}
            className="flex items-center gap-2 rounded-lg bg-destructive px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
          >
            <X className="h-4 w-4" />
            End Stream
          </button>
        </div>

        {/* Video Preview */}
        <div className="flex-1 relative bg-black">
          {!isPublishing && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
                <p className="text-white">Starting your stream...</p>
              </div>
            </div>
          )}

          {localVideoTrack && (
            <VideoPlayer
              videoTrack={localVideoTrack}
              className="w-full h-full object-cover"
            />
          )}

          {/* Controls Overlay */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <button
              onClick={handleToggleMic}
              className={`rounded-full p-4 transition-all ${
                isAudioEnabled
                  ? 'bg-secondary/80 backdrop-blur-sm hover:bg-secondary'
                  : 'bg-destructive/80 backdrop-blur-sm hover:bg-destructive'
              }`}
            >
              {isAudioEnabled ? (
                <Mic className="h-6 w-6 text-white" />
              ) : (
                <MicOff className="h-6 w-6 text-white" />
              )}
            </button>

            <button
              onClick={handleToggleCamera}
              className={`rounded-full p-4 transition-all ${
                isVideoEnabled
                  ? 'bg-secondary/80 backdrop-blur-sm hover:bg-secondary'
                  : 'bg-destructive/80 backdrop-blur-sm hover:bg-destructive'
              }`}
            >
              {isVideoEnabled ? (
                <Video className="h-6 w-6 text-white" />
              ) : (
                <VideoOff className="h-6 w-6 text-white" />
              )}
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="border-t border-border px-6 py-3 bg-card">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <div>
                <span className="text-muted-foreground">Duration: </span>
                <span className="font-semibold">00:00:00</span>
              </div>
              <div>
                <span className="text-muted-foreground">Earnings: </span>
                <span className="font-semibold text-primary">0 tokens</span>
              </div>
            </div>
            <div className="text-muted-foreground">
              Quality: HD
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};