import { useEffect, useState } from 'react';
import { X, Mic, MicOff, Video as VideoIcon, VideoOff, Users, Coins, Heart } from 'lucide-react';
import { useAgora } from '@/hooks/useAgora';
import { VideoPlayer } from '@/components/VideoPlayer';
import { Stream } from '@/services/streams.service';

interface StreamViewerProps {
  stream: Stream;
  agoraCredentials: {
    appId: string;
    channel: string;
    token: string;
    uid: number;
  };
  onClose: () => void;
}

export const StreamViewer = ({ stream, agoraCredentials, onClose }: StreamViewerProps) => {
  const [tipAmount, setTipAmount] = useState('');
  const [message, setMessage] = useState('');

  const {
    localVideoTrack,
    localAudioTrack,
    remoteUsers,
    isJoined,
    joinChannel,
    leaveChannel,
    toggleMicrophone,
    toggleCamera,
  } = useAgora({
    appId: agoraCredentials.appId,
    channel: agoraCredentials.channel,
    token: agoraCredentials.token,
    uid: agoraCredentials.uid,
  });

  useEffect(() => {
    // Join as audience when component mounts
    joinChannel('audience');

    return () => {
      leaveChannel();
    };
  }, []);

  const handleSendTip = () => {
    if (!tipAmount) return;
    // TODO: Implement tip sending via API
    console.log('Sending tip:', tipAmount, 'tokens');
    setTipAmount('');
  };

  const handleSendMessage = () => {
    if (!message) return;
    // TODO: Implement chat via Agora RTM or your own chat system
    console.log('Sending message:', message);
    setMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
      <div className="relative w-full h-full max-w-7xl mx-auto p-4 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-primary gold-glow">{stream.name}</h2>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>{stream.viewers.toLocaleString()} viewers</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Video Player */}
          <div className="lg:col-span-3 relative rounded-xl overflow-hidden border border-border bg-black">
            {!isJoined && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
                  <p className="text-muted-foreground">Connecting to stream...</p>
                </div>
              </div>
            )}
            
            {isJoined && remoteUsers.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <VideoIcon className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">Waiting for broadcaster...</p>
                </div>
              </div>
            )}

            {/* Remote User Video */}
            {remoteUsers.map((user) => (
              <VideoPlayer
                key={user.uid}
                videoTrack={user.videoTrack || null}
                className="w-full h-full"
              />
            ))}

            {/* Live Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-2 rounded-lg bg-gradient-to-r from-live/90 to-live/70 backdrop-blur-sm px-3 py-1.5 shadow-lg">
              <span className="h-2 w-2 rounded-full bg-white live-pulse" />
              <span className="text-sm font-bold text-white">LIVE</span>
            </div>

            {/* Category */}
            <div className="absolute top-4 right-4 rounded-lg bg-primary/10 backdrop-blur-sm px-3 py-1.5">
              <span className="text-sm font-medium text-primary">{stream.category}</span>
            </div>
          </div>

          {/* Chat & Actions Sidebar */}
          <div className="flex flex-col gap-4">
            {/* Tip Box */}
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="text-sm font-semibold mb-3">Send a Tip</h3>
              <div className="flex gap-2 mb-3">
                <input
                  type="number"
                  value={tipAmount}
                  onChange={(e) => setTipAmount(e.target.value)}
                  placeholder="Amount"
                  className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
                />
                <button
                  onClick={handleSendTip}
                  className="gradient-gold rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-gold hover:opacity-90 transition-opacity"
                >
                  <Heart className="h-4 w-4" />
                </button>
              </div>
              <div className="flex gap-2">
                {[10, 25, 50, 100].map((amount) => (
                  <button
                    key={amount}
                    onClick={() => setTipAmount(amount.toString())}
                    className="flex-1 rounded-lg border border-border bg-secondary px-2 py-1.5 text-xs font-medium hover:bg-primary/10 hover:border-primary hover:text-primary transition-colors"
                  >
                    {amount}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat */}
            <div className="flex-1 rounded-xl border border-border bg-card flex flex-col">
              <div className="border-b border-border p-3">
                <h3 className="text-sm font-semibold">Live Chat</h3>
              </div>
              
              <div className="flex-1 p-3 overflow-y-auto">
                <p className="text-xs text-muted-foreground text-center py-4">
                  Chat will appear here...
                </p>
              </div>

              <div className="border-t border-border p-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message..."
                    className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};