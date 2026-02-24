import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast'; // 🌟 NEW: Imported the pop-up tool
import { useNavigate } from 'react-router-dom'; // 🌟 NEW: Imported the navigation tool

const Home = () => {
  const [roomId, setRoomId] = useState('');
  const [username, setUsername] = useState('');
  
  const navigate = useNavigate(); // 🌟 NEW: Created our "taxi" to drive us to the next page

  const createNewRoom = (e) => {
    e.preventDefault();
    const id = uuidv4();
    setRoomId(id);
    toast.success('Created a new room'); // 🌟 NEW: Green success pop-up!
  };

  // 🌟 NEW: The function that runs when you click "Join"
  const joinRoom = () => {
    if (!roomId || !username) {
      toast.error('ROOM ID & username is required'); // 🌟 NEW: Red error pop-up!
      return; 
    }

    // If both boxes are filled, go to the Editor Page and pass the username
    navigate(`/editor/${roomId}`, {
      state: {
        username,
      },
    });
  };

  // 🌟 NEW: Lets you press "Enter" on your keyboard to join
  const handleInputEnter = (e) => {
    if (e.code === 'Enter') {
      joinRoom();
    }
  };

  return (
    <div className="homePageWrapper">
      <div className="formWrapper">
        <img 
            className="homePageLogo" 
            src="/logo.png" 
            alt="code-sync-logo" 
            style={{height: '80px'}} 
        />
        <h4 className="mainLabel">Paste invitation ROOM ID</h4>
        
        <div className="inputGroup">
          <input
            type="text"
            className="inputBox"
            placeholder="ROOM ID"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            onKeyUp={handleInputEnter} // 🌟 NEW: Connected Enter key
          />
          <input
            type="text"
            className="inputBox"
            placeholder="USERNAME"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyUp={handleInputEnter} // 🌟 NEW: Connected Enter key
          />
          
          {/* 🌟 NEW: Connected the Join button to our joinRoom function */}
          <button className="btn joinBtn" onClick={joinRoom}>Join</button>
          
          <span className="createInfo">
            If you don't have an invite then create &nbsp;
            <a onClick={createNewRoom} href="" className="createNewBtn">
              new room
            </a>
          </span>
        </div>
      </div>
      
      <footer>
        <h4>
          Built with ❤️ by &nbsp;
          <a href="https://github.com/nikhi">Chahak</a>
        </h4>
      </footer>
    </div>
  );
};

export default Home;