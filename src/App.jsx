import React, { useState } from 'react';
import ChatPage from './components/ChatPage';

export default function App(){
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return <ChatPage user={user} />;
}

function Login({ onLogin }) {
  const [name, setName] = useState('');
  return (
    <div style={{padding:20}}>
      <h3>WhatsApp 1-to-1 (Demo)</h3>
      <input placeholder="Your username" value={name} onChange={e=>setName(e.target.value)} />
      <button onClick={()=> name && onLogin(name)}>Enter</button>
    </div>
  );
}
