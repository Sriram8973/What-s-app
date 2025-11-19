import React, { useEffect, useState, useRef } from 'react';
import { connectSocket, sendMessageToRoom, subscribeToRoom } from '../ws';

function roomIdFor(a, b) {
  return [a, b].sort().join('_');
}

export default function ChatPage({ user }) {
  const [peer, setPeer] = useState('');
  const [roomId, setRoomId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const messagesRef = useRef(null);

  useEffect(() => {
    connectSocket(() => {});
  }, []);

  useEffect(() => {
    if (!roomId) return;
    subscribeToRoom(roomId, (msg) => {
      if (msg.from !== user){
      setMessages(prev => [...prev, msg]);
      }
    });
  }, [roomId]);

  function startChat() {
    if (!peer) return;
    const id = roomIdFor(user, peer);
    setRoomId(id);
    setMessages([]);
  }

  function handleSend() {
    if (!roomId || !text) return;
    const msg = { from: user, to: peer, content: text, timestamp: Date.now() };
    sendMessageToRoom(roomId, msg);
    setMessages(prev => [...prev, msg]);
    setText('');
  }

  return (
    <div style={{padding:20, maxWidth:800}}>
      <div style={{display:'flex', gap:8, marginBottom:12}}>
        <div style={{flex:1}}><strong>Logged in as:</strong> {user}</div>
        <input placeholder="Peer username" value={peer} onChange={e=>setPeer(e.target.value)} />
        <button onClick={startChat}>Start 1-to-1</button>
      </div>

      <div style={{height:400, border:'1px solid #ddd', padding:10, overflowY:'auto'}} ref={messagesRef}>
        {roomId ? <div style={{marginBottom:8, color:'#666'}}>Room: {roomId}</div> : <div style={{marginBottom:8, color:'#666'}}>Enter peer and start chat</div>}
        {messages.map((m,i) => (
          <div key={i} style={{marginBottom:10}}>
            <b>{m.from}</b>: {m.content}
            <div style={{fontSize:11, color:'#666'}}>{new Date(m.timestamp).toLocaleTimeString()}</div>
          </div>
        ))}
      </div>

      <div style={{display:'flex', gap:8, marginTop:8}}>
        <input value={text} onChange={e=>setText(e.target.value)} style={{flex:1}} placeholder="Type a message" />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}
