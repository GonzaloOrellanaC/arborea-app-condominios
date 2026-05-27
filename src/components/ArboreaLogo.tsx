import React from 'react';

const ArboreaLogo: React.FC<{ size?: number }> = ({ size = 48 }) => {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sage-grad-man" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7a9e87"></stop>
          <stop offset="100%" stopColor="#4a6754"></stop>
        </linearGradient>
        <linearGradient id="gold-grad-man" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8c6e51"></stop>
          <stop offset="50%" stopColor="#c4a482"></stop>
          <stop offset="100%" stopColor="#eaddcc"></stop>
        </linearGradient>
      </defs>
      <path d="M100,15 C140,15 175,38 175,85 C175,135 125,175 100,185 C75,175 25,135 25,85 C25,38 60,15 100,15 Z" fill="none" stroke="url(#gold-grad-man)" strokeWidth="4.5"></path>
      <line x1="100" y1="40" x2="100" y2="155" stroke="url(#gold-grad-man)" strokeWidth="3" strokeLinecap="round"></line>
      <path d="M100,50 C65,70 55,105 75,130 C85,140 95,145 100,145 Z" fill="url(#sage-grad-man)" opacity="0.95"></path>
      <path d="M100,50 C135,70 145,105 125,130 C115,140 105,145 100,145" fill="none" stroke="url(#sage-grad-man)" strokeWidth="5" strokeLinecap="round"></path>
      <path d="M88,145 L98,145" stroke="url(#gold-grad-man)" strokeWidth="3" strokeLinecap="round"></path>
      <path d="M88,135 L98,135" stroke="url(#gold-grad-man)" strokeWidth="3" strokeLinecap="round"></path>
    </svg>
  );
};

export default ArboreaLogo;
