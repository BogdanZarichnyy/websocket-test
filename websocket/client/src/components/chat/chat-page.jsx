import BodyChat from "./components/body-chat";
import MessageBlock from "./components/message-block";
import Sidebar from "./components/sidebar";
import styles from './chat-page.module.css';
import { useEffect, useState } from "react";

const ChatPage = ({ socket }) => {
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    socket.on('responseMessage', (data) => 
      setMessages([...messages, data])
    )
  }, [socket, messages]);

  useEffect(() => {
    socket.on('responseTyping', (data) => {
      console.log('useEffect', data);
      setStatus(data);
      setTimeout(() => setStatus(''), 3000);
    });
  }, [socket]);

  return (
    <div className={styles.chat}>
      <Sidebar socket={socket} />
      <main className={styles.main}>
        <BodyChat messages={messages} status={status} socket={socket} />
        <MessageBlock socket={socket} />
      </main>
    </div>
  );
}

export default ChatPage;