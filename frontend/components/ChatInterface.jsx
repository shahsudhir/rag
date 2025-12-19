'use client';

import { useState } from 'react';
import Header from './Header';
import FileUploader from './FileUploader';
import MessageList from './MessageList';
import ChatInput from './ChatInput';

export default function ChatInterface() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const addMessage = (role, content) => {
    setMessages((prev) => [...prev, { role, content }]);
  };

  const handleUpload = async (file) => {
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    addMessage('assistant', 'Uploading document...');

    try {
      const res = await fetch('http://127.0.0.1:8000/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setUploadedFileName(file.name);
        addMessage('assistant', `✅ ${data.message}`);
      } else {
        addMessage('assistant', `❌ Upload failed: ${data.detail || 'Unknown error'}`);
      }
    } catch (err) {
      addMessage('assistant', '❌ Could not connect to backend. Is it running?');
    }
  };

  const handleSend = async () => {
    if (!question.trim() || !uploadedFileName) return;

    const userQuestion = question;
    addMessage('user', userQuestion);
    setQuestion('');
    setIsLoading(true);

    try {
      const res = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: userQuestion,
          file_name: uploadedFileName,
        }),
      });

      const data = await res.json();
      addMessage('assistant', data.answer || 'No response received.');
    } catch (err) {
      addMessage('assistant', '❌ Failed to get answer from server.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 flex flex-col">
      <Header />
      <div className="flex-1 max-w-5xl mx-auto w-full flex flex-col shadow-2xl rounded-t-3xl overflow-hidden bg-white">
        <FileUploader onUpload={handleUpload} uploadedFileName={uploadedFileName} />
        <MessageList messages={messages} isLoading={isLoading} />
        <ChatInput
          question={question}
          setQuestion={setQuestion}
          onSend={handleSend}
          disabled={!uploadedFileName || isLoading}
        />
      </div>
    </div>
  );
}