import React from 'react';
import { useState } from 'react';
import Header from '../frontend/components/Header';
import FileUploader from '../frontend/components/FileUploader';
import MessageList from '../frontend/components/MessageList';
import ChatInput from '../frontend/components/ChatInput';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [question, setQuestion] = useState('');
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const addMessage = (role, content) => {
    setMessages(prev => [...prev, { role, content }]);
  };

  const handleUpload = async (file) => {
    if (!file) return;
    setIsUploading(true);

    const formData = new FormData();
    formData.append('file', file);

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
        addMessage('assistant', `❌ ${data.detail || 'Upload failed'}`);
      }
    } catch (err) {
      addMessage('assistant', '❌ Cannot connect to backend');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSend = async () => {
    if (!question.trim() || !uploadedFileName) return;

    addMessage('user', question);
    const currentQuestion = question;
    setQuestion('');
    setIsLoading(true);

    try {
      const res = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: currentQuestion, file_name: uploadedFileName }),
      });
      const data = await res.json();
      addMessage('assistant', data.answer);
    } catch (err) {
      addMessage('assistant', '❌ Failed to get response');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col">
      <Header />
      <FileUploader
        onUpload={handleUpload}
        uploadedFileName={uploadedFileName}
        isUploading={isUploading}
      />
      <MessageList messages={messages} isLoading={isLoading} />
      <ChatInput
        question={question}
        setQuestion={setQuestion}
        onSend={handleSend}
        disabled={!uploadedFileName || isLoading}
      />
    </div>
  );
}
