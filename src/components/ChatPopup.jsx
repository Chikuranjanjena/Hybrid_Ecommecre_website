import React, { useState, useEffect } from 'react';
import { IoCloseOutline, IoSend } from 'react-icons/io5';

const ChatPopup = ({ sellerInfo, handleClosePopup }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  useEffect(() => {
    // This effect runs when the popup opens, setting initial messages
    if(sellerInfo) {
        setMessages([
            { id: 1, text: `Hi! I'm interested in the ${sellerInfo.title}. Is it still available?`, sender: 'user' },
            { id: 2, text: `Hello! Yes, the ${sellerInfo.title} is available. How can I help you?`, sender: 'seller' },
        ]);
    }
  }, [sellerInfo]);


  // If no seller info is provided, don't render the popup
  if (!sellerInfo) return null;

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim() === '') return;

    const userMessage = { id: Date.now(), text: newMessage, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');

    // Simulate an automated seller response after 1.5 seconds
    setTimeout(() => {
      const sellerResponse = { id: Date.now() + 1, text: 'Thanks for your message! I will get back to you shortly.', sender: 'seller' };
      setMessages(prev => [...prev, sellerResponse]);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative flex flex-col w-full max-w-lg h-[70vh] p-4 mx-4 bg-white dark:bg-gray-900 rounded-lg shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-2 dark:border-gray-700">
          <h1 className="text-xl font-semibold">Chat with {sellerInfo.seller}</h1>
          <IoCloseOutline className="text-2xl cursor-pointer" onClick={handleClosePopup} />
        </div>

        {/* Message Area */}
        <div className="flex-grow my-4 space-y-4 overflow-y-auto">
            {messages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${msg.sender === 'user' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
                        {msg.text}
                    </div>
                </div>
            ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSendMessage} className="flex items-center gap-2 border-t pt-2 dark:border-gray-700">
          <input
            type="text"
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="w-full px-3 py-2 border rounded-full dark:border-gray-600 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button type="submit" className="bg-primary text-white p-3 rounded-full hover:bg-primary/90 transition">
            <IoSend />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatPopup;

