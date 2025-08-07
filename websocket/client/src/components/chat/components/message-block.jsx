import { useState } from 'react';
import styles from './message-block.module.css';

const MessageBlock = ({ socket }) => {
  const [message, setMessage] = useState('');

  const handlerSend = (e) => {
    e.preventDefault();

    if(message.trim() ?? localStorage.getItem('user')) {
      socket.emit('message', { // Активуємо еміт з ідентифікатором message
        text: message,
        name: localStorage.getItem('user'),
        id: `${socket.id}-${Math.random()}`, // Коли ми будемо відмальовувати список повідомлень в реакті,
// то їх ідентифікатори будуть пересікатися, тобто реакт буде не додавати нове повідомлення до існуючого 
// масиву даних, а попросту перемальовувати весь масив затираючи попередні дані, тому потрібно ідентифікаторам
// додавати якісь рандомні унікальні дані, щоб для map() => key={id} вони були унікальні
        socketId: socket.id
      });
    }

    // console.log({
    //   user: localStorage.getItem('user'),
    //   message
    // });
    
    setMessage('');
  }

  const isTyping = () => {
    socket.emit('typing', `${localStorage.getItem('user')} is typing`)
  }

  return (
    <div className={styles.messageBlock}>
      <form className={styles.form} onSubmit={handlerSend}>
        <input 
          className={styles.userMessage} 
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={isTyping}
        />
        <button className={styles.button} type="submit">Відповісти</button>
      </form>
    </div>
  );
}

export default MessageBlock;