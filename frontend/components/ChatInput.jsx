import React from "react";
export default function ChatInput({ question, setQuestion, onSend, disabled }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="p-6 border-t border-gray-200 bg-gray-50">
      <div className="flex gap-4 max-w-4xl mx-auto">
        <textarea
          rows="1"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about the document..."
          disabled={disabled}
          className="flex-1 px-5 py-4 text-lg border border-gray-300 rounded-2xl resize-none focus:outline-none focus:ring-4 focus:ring-indigo-300"
        />
        <button
          onClick={onSend}
          disabled={disabled || !question.trim()}
          className="px-8 py-4 bg-indigo-600 text-white font-semibold rounded-2xl hover:bg-indigo-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition shadow-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
}