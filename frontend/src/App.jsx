import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import logo from './logo.svg';
import { Sun, Moon } from 'lucide-react';
import './index.css';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  // Chat
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);
  // Journal
  const [date, setDate] = useState('');
  const [mood, setMood] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages(m => [...m, { from: 'You', text: input }]);
    setInput('');
    try {
      const { data } = await axios.post('http://localhost:5000/chat', { message: input });
      setMessages(m => [...m, { from: 'Serenica', text: data.reply }]);
    } catch {
      setMessages(m => [...m, { from: 'Serenica', text: 'Error sending.' }]);
    }
  };

  const saveJournal = async () => {
    if (!date || !mood || !note.trim()) {
      alert('Fill all fields');
      return;
    }
    try {
      await axios.post('http://localhost:5000/journal', { date, mood, note });
      alert('Saved');
      setDate(''); setMood(''); setNote('');
    } catch {
      alert('Error saving.');
    }
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-900 dark:text-gray-100">
        {/* Header */}
        <header className="bg-gradient-to-r from-purple-400 to-purple-600 text-white">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img src={logo} alt="Serenica" className="w-8 h-8" />
              <div>
                <h1 className="text-2xl font-bold">Serenica</h1>
                <p className="text-sm opacity-75">Your Indian AI wellness companion</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <select className="form-select">
                <option>English</option>
                <option>Hindi</option>
                <option>Bengali</option>
              </select>
              <button className="btn-primary" onClick={()=>alert('Exported')}>Export</button>
              <button className="btn-secondary" onClick={()=>alert('Journal Exported')}>Export Journal</button>
              <button className="toggle-btn" onClick={()=>setDarkMode(d=>!d)}>
                {darkMode ? <Sun/> : <Moon/>}
              </button>
            </div>
          </div>
        </header>

        {/* Main Grid */}
        <main className="container mx-auto px-4 py-8 grid grid-cols-12 gap-4">
          {/* Deep Breathing */}
          <section className="col-span-12 lg:col-span-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">🌸 Deep Breathing</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Inhale 4s, exhale 6s</p>
            <div className="flex justify-center">
              <div className="breathing-circle">EXHALE</div>
            </div>
          </section>

          {/* Weekly Mood */}
          <section className="col-span-12 lg:col-span-4 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Weekly Mood</h2>
            <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </section>

          {/* Chat */}
          <section className="col-span-12 lg:col-span-8 bg-white dark:bg-gray-800 p-6 rounded-lg shadow flex flex-col">
            <h2 className="text-xl font-semibold mb-2">💬 Chat with Serenica</h2>
            <div className="flex-1 overflow-y-auto p-4 mb-4 bg-gray-50 dark:bg-gray-900 rounded">
              {messages.map((m,i)=>(
                <p key={i} className={m.from==='You'?'text-right':'text-left'}>
                  <strong>{m.from}:</strong> {m.text}
                </p>
              ))}
              <div ref={endRef}/>
            </div>
            <div className="flex space-x-2">
              <input type="text" className="form-input" placeholder="Type..." value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&sendMessage()}/>
              <button className="btn-primary" onClick={sendMessage}>Send</button>
            </div>
          </section>

          {/* Journal */}
          <section className="col-span-12 lg:col-span-4 bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">📝 Journal Entry</h2>
            <div className="space-y-3">
              <input type="date" className="form-input" value={date} onChange={e=>setDate(e.target.value)}/>
              <select className="form-select" value={mood} onChange={e=>setMood(e.target.value)}>
                <option value=''>Select Mood</option><option>Happy</option><option>Sad</option><option>Stressed</option>
              </select>
              <textarea rows={4} className="form-textarea" placeholder="Thoughts..." value={note} onChange={e=>setNote(e.target.value)}/>
              <button className="btn-primary w-full" onClick={saveJournal}>Save Note</button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

