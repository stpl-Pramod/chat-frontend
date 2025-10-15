import { useState } from "react";
import axios from "axios";
import Chat from "./Chat";

function App() {
  return(
    <>
    <div>
      <Chat />
    </div>
    </>
  )
//   const [message, setMessage] = useState("");
//   const [reply, setReply] = useState("");

//   const sendMessage = async () => {
//   const response = await fetch("http://localhost:5000/chat", {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//     },
//     body: JSON.stringify({ message: "Hello ChatGPT!" }),
//   });
//   const data = await response.json();
//   console.log(data.reply);
// };


//   return (
//     <div style={{ padding: 20 }}>
//       <h2>ChatGPT Demo</h2>
//       <textarea
//         rows="4"
//         cols="50"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//         placeholder="Type your message here..."
//       />
//       <br />
//       <button onClick={sendMessage}>Send</button>
//       <h3>Response:</h3>
//       <p>{reply}</p>
//     </div>
//   );
}

export default App;
