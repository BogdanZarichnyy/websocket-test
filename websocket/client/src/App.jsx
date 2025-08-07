import ChatPage from "./components/chat/chat-page";
import Home from "./components/home/home";
import { socketIO } from "./socket";
import { Routes, Route } from 'react-router-dom';

// const socket = socketIO.connected;

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home socket={socketIO}/>} />
      <Route path="/chat" element={<ChatPage socket={socketIO}/>} />
    </Routes>
  )
}

export default App
