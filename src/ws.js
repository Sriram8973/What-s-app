import SockJS from 'sockjs-client';
import Stomp from 'stompjs';

let stompClient = null;
const subs = new Map(); // roomId -> callback

export function connectSocket(onReady) {
  if (stompClient && stompClient.connected) { onReady(); return; }
  const socket = new SockJS('http://localhost:8080/ws-chat');
  stompClient = Stomp.over(socket);
  if (stompClient) stompClient.debug = null;

  stompClient.connect({}, () => {
    onReady();
  }, (err) => {
    console.error('STOMP connect error', err);
  });
}

export function subscribeToRoom(roomId, cb) {
  subs.set(roomId, cb);
  if (stompClient && stompClient.connected) {
    const sub = stompClient.subscribe('/topic/room-' + roomId, message => {
      try {
        const body = JSON.parse(message.body);
        cb(body);
      } catch(e){ console.error(e); }
    });
    cb._sub = sub;
  } else {
    // try to subscribe when connected in future
    connectSocket(()=>subscribeToRoom(roomId, cb));
  }
}

export function sendMessageToRoom(roomId, message) {
  if (stompClient && stompClient.connected) {
    stompClient.send('/app/chat/' + roomId, {}, JSON.stringify(message));
  } else {
    console.warn('not connected yet');
  }
}
