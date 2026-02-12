import { useEffect, useRef, useState } from 'react';
import AgoraRTC, {
  IAgoraRTCClient,
  ICameraVideoTrack,
  IMicrophoneAudioTrack,
  IAgoraRTCRemoteUser,
  UID,
} from 'agora-rtc-sdk-ng';

interface UseAgoraOptions {
  appId: string;
  channel: string;
  token: string | null; // null for testing mode, string for secure mode
  uid?: UID;
}

interface AgoraState {
  localVideoTrack: ICameraVideoTrack | null;
  localAudioTrack: IMicrophoneAudioTrack | null;
  remoteUsers: IAgoraRTCRemoteUser[];
  client: IAgoraRTCClient | null;
  isJoined: boolean;
  isPublishing: boolean;
}

export const useAgora = ({ appId, channel, token, uid }: UseAgoraOptions) => {
  const [state, setState] = useState<AgoraState>({
    localVideoTrack: null,
    localAudioTrack: null,
    remoteUsers: [],
    client: null,
    isJoined: false,
    isPublishing: false,
  });

  const clientRef = useRef<IAgoraRTCClient | null>(null);

  useEffect(() => {
    // Initialize Agora client
    const client = AgoraRTC.createClient({ mode: 'live', codec: 'vp8' });
    clientRef.current = client;

    // Set up event listeners
    client.on('user-published', async (user, mediaType) => {
      await client.subscribe(user, mediaType);
      
      setState((prev) => ({
        ...prev,
        remoteUsers: Array.from(client.remoteUsers),
      }));

      if (mediaType === 'video') {
        // Remote user video is ready to play
        console.log('Remote user video published:', user.uid);
      }
      if (mediaType === 'audio') {
        // Remote user audio is ready to play
        user.audioTrack?.play();
      }
    });

    client.on('user-unpublished', (user) => {
      setState((prev) => ({
        ...prev,
        remoteUsers: Array.from(client.remoteUsers),
      }));
    });

    client.on('user-left', (user) => {
      setState((prev) => ({
        ...prev,
        remoteUsers: prev.remoteUsers.filter((u) => u.uid !== user.uid),
      }));
    });

    setState((prev) => ({ ...prev, client }));

    return () => {
      // Cleanup
      client.removeAllListeners();
      if (state.localVideoTrack) {
        state.localVideoTrack.close();
      }
      if (state.localAudioTrack) {
        state.localAudioTrack.close();
      }
      client.leave();
    };
  }, []);

  const joinChannel = async (role: 'host' | 'audience' = 'audience') => {
    if (!clientRef.current) return;

    try {
      await clientRef.current.setClientRole(role);
      
      // Join with token (secure mode) or without token (testing mode)
      // If token is null, Agora will use testing mode (App ID only)
      await clientRef.current.join(appId, channel, token, uid || null);
      
      setState((prev) => ({ ...prev, isJoined: true }));
      
      if (token) {
        console.log('✅ Joined channel (SECURE MODE):', channel);
      } else {
        console.log('⚠️ Joined channel (TESTING MODE - Not secure!):', channel);
      }
    } catch (error) {
      console.error('Failed to join channel:', error);
      throw error;
    }
  };

  const startPublishing = async () => {
    if (!clientRef.current || !state.isJoined) return;

    try {
      // Create local tracks
      const videoTrack = await AgoraRTC.createCameraVideoTrack();
      const audioTrack = await AgoraRTC.createMicrophoneAudioTrack();

      setState((prev) => ({
        ...prev,
        localVideoTrack: videoTrack,
        localAudioTrack: audioTrack,
      }));

      // Publish tracks
      await clientRef.current.publish([videoTrack, audioTrack]);
      
      setState((prev) => ({ ...prev, isPublishing: true }));
      console.log('Successfully started publishing');
    } catch (error) {
      console.error('Failed to start publishing:', error);
      throw error;
    }
  };

  const stopPublishing = async () => {
    if (!clientRef.current || !state.isPublishing) return;

    try {
      if (state.localVideoTrack) {
        state.localVideoTrack.close();
      }
      if (state.localAudioTrack) {
        state.localAudioTrack.close();
      }

      await clientRef.current.unpublish();
      
      setState((prev) => ({
        ...prev,
        localVideoTrack: null,
        localAudioTrack: null,
        isPublishing: false,
      }));
      console.log('Stopped publishing');
    } catch (error) {
      console.error('Failed to stop publishing:', error);
    }
  };

  const leaveChannel = async () => {
    if (!clientRef.current) return;

    try {
      if (state.isPublishing) {
        await stopPublishing();
      }
      
      await clientRef.current.leave();
      
      setState((prev) => ({
        ...prev,
        isJoined: false,
        remoteUsers: [],
      }));
      console.log('Left channel');
    } catch (error) {
      console.error('Failed to leave channel:', error);
    }
  };

  const toggleMicrophone = async () => {
    if (state.localAudioTrack) {
      await state.localAudioTrack.setEnabled(!state.localAudioTrack.enabled);
    }
  };

  const toggleCamera = async () => {
    if (state.localVideoTrack) {
      await state.localVideoTrack.setEnabled(!state.localVideoTrack.enabled);
    }
  };

  return {
    ...state,
    joinChannel,
    leaveChannel,
    startPublishing,
    stopPublishing,
    toggleMicrophone,
    toggleCamera,
  };
};