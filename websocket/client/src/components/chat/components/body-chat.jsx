import { useNavigate } from 'react-router-dom';
import styles from './body-chat.module.css';

const BodyChat = ({ messages, status, socket }) => {
  const navigate = useNavigate();
  
  const handleLeave = () => {
    const user = { 
      user: localStorage.getItem('user'), 
      socketId: localStorage.getItem('socketId'),
    }

    localStorage.removeItem('user');
    localStorage.removeItem('socketId');

    // console.log('disconnecting user', user);

    socket.emit('disconnectingUser', user);
    // socket.disconnect();

    navigate('/');
  }

  return (
    <>
      <header className={styles.header}>
        <button className={styles.button} type="button" onClick={handleLeave}>
          Покинути чат
        </button>

        <div className={styles.listUsers}>
          {
            messages.map((message) =>
              message.name === localStorage.getItem('user') ? (
                <div className={styles.chats} key={message.id}>
                  <p className={styles.senderName}>Моє повідомлення</p>
                  <div className={styles.messageSender}>
                    <p>{message.text}</p>
                  </div>
                </div>
              ) : (
                <div className={styles.chats} key={message.id}>
                  <p>{message.name}</p>
                  <div className={styles.messageRecipient}>
                    <p>{message.text}</p>
                  </div>
                </div>
              )
            )
          }
        </div>
        <div className={styles.status}>
          <p>{status}</p>
        </div>
      </header>
    </>
  );
}

export default BodyChat;