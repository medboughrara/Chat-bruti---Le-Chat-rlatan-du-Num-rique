import React, { useState, useRef, useEffect, useCallback } from 'react';
import MessageBubble from './MessageBubble';
import { getResponse } from '../logic/aristochat';
import avatarImg from '../assets/avatar.png';
import './ChatInterface.css';

const ChatInterface = () => {
    const [messages, setMessages] = useState([
        { id: 1, text: "Salutations, humain. Je suis Aristochat-te. Avez-vous apporté des chaussettes ?", sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [modelStatus, setModelStatus] = useState('ready'); // Always ready (rule-based)
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = useCallback(() => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Rule-based responses (always works, no AI needed)
        const delay = 800 + Math.random() * 1200;
        setTimeout(() => {
            const responseText = getResponse(input);
            const botMsg = {
                id: Date.now() + 1,
                text: responseText,
                sender: 'bot'
            };
            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, delay);
    }, [input]);

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <div className="chat-interface">
            <div className="chat-header">
                <div className="avatar-container">
                    <img src={avatarImg} alt="Aristochat-te" className="avatar" />
                    <div className="status-dot ready" />
                </div>
                <div className="bot-info">
                    <h2>Aristochat-te</h2>
                    <p>Philosophe de canapé</p>
                </div>
            </div>
            <div className="messages-area">
                {messages.map(msg => (
                    <MessageBubble key={msg.id} message={msg} />
                ))}
                {isTyping && (
                    <div className="typing-indicator">
                        Aristochat-te vous juge...
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>
            <div className="input-area">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Posez une question (à vos risques et périls)..."
                    disabled={isTyping}
                />
                <button onClick={handleSend} disabled={isTyping}>
                    {isTyping ? '...' : 'Envoyer'}
                </button>
            </div>
        </div>
    );
};

export default ChatInterface;
