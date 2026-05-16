const CONFIG = {
  // IMPORTANT: Replace with your PC's local IP or your public hosted URL
  SIGNALING_SERVER: 'http://192.168.1.72:3001', 
  
  ICE_SERVERS: [
    { urls: 'stun:stun.l.google.com:19302' },
  ],
};

export default CONFIG;
