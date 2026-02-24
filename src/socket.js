import { io } from 'socket.io-client';

export const initSocket = async () => {
    const options = {
        'force new connection': true,
        reconnectionAttempt: 'Infinity',
        timeout: 10000,
        transports: ['websocket'],
    };
    
    // This is React calling our Node.js server! ☎️
    return io('https://sync-speed.onrender.com', options); 
};