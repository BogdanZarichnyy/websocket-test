import { useEffect, useState } from 'react';
import styles from './sidebar.module.css';

const Sidebar = ({ socket }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    socket.on('responseNewUser', (data) => setUsers(data));
  }, [socket, users]);

  const filterList = users.filter((user, index, arrayUsers) =>
    index === arrayUsers.findIndex((t) => (
      t.user === user.user && t.socketId === user.socketId
    ))
  );

  return (
    <div className={styles.sidebar}>
      <h2>ChatPage</h2>
      <h4 className={styles.title}>Active users</h4>
      <ul className={styles.listUsers}>
        {
          !!filterList && filterList.map((user) =>
            <li key={user.socketId}>{user.user}</li>
          )
        }
      </ul>
    </div>
  );
}

export default Sidebar;