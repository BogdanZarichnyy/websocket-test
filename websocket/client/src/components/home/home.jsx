import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from './home.module.css';

const Home = ({ socket }) => {
  const [user, setUser] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) {
      return null;
    }
    localStorage.setItem('user', user);
    localStorage.setItem('socketId', socket.id);
    socket.emit('newUser', { user: user, socketId: socket.id });
    navigate('/chat');
  }

  return (
    <div className={styles.main}>
      <h1>Home</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.title}>Вхід в чат</h2>
        <label htmlFor="user"></label>
        <input 
          className={styles.input} 
          type="text" 
          id="user" 
          value={user} 
          onChange={(e) => setUser(e.target.value)} 
          placeholder="Введіть нікнейм" />
        <button className={styles.button} type="submit">Вхід</button>
      </form>
    </div>
  );
}

export default Home;