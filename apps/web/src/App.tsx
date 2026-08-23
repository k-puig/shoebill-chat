import { useState } from "react";
import { authClient } from "@shoebill/schema/auth-client";

function sendData(username: string, password: string) {
  console.log(username, password);
}

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <div className="h-screen bg-red-500 flex flex-col items-center">
        <div className="h-screen" />
        <div>
          <input
            className="bg-white"
            type="text"
            onChange={(c) => setUsername(c.target.value)}
          />
        </div>
        <div>
          <input
            className="bg-white"
            type="text"
            onChange={(c) => setPassword(c.target.value)}
          />
        </div>
        <div>
          <button onClick={() => sendData(username, password)}>Submit</button>
        </div>
        <div className="h-screen" />
        <div>
          <p>
            {`${username}:${password}`}
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
