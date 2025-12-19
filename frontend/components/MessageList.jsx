import React from 'react';
import MessageBubble from './MessageBubble';
import LoadingDots from './LoadingDots';

export default function MessageList({ messages, isLoading }) {
  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center text-gray-500">
        <div className="text-8xl mb-6">📚</div>
        <p className="text-2xl font-medium">Upload a document to begin</p>
        <p className="mt-2 text-lg">Ask anything about its content</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4">
      {messages.map((msg, i) => (
        <MessageBubble key={i} message={msg} />
      ))}
      {isLoading && (
        <div className="flex justify-start">
          <div className="bg-gray-100 px-6 py-4 rounded-3xl shadow-lg rounded-tl-none">
            <LoadingDots />
          </div>
        </div>
      )}
    </div>
  );
}