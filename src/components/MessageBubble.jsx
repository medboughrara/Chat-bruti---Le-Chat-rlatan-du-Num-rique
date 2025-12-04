import React from 'react';
import './MessageBubble.css';

const MessageBubble = ({ message }) => {
    const isBot = message.sender === 'bot';
    return (
        <div className={`message-bubble ${isBot ? 'bot' : 'user'}`}>
            <div className="bubble-content">
                {message.text}
            </div>
            <div className="bubble-time">
                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>
    );
};

export default MessageBubble;
