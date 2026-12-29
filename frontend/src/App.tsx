import axios from "axios";
import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function submitHandler() {
    try {
      const { data } = await axios.post(
        "http://localhost:3000/signin",
        {
          username,
          email,
          password,
        },
        {
          withCredentials: true,
        },
      );
      alert(`msg : ${JSON.stringify(data)}`);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        console.error("Signin failed:", err.response?.data || err.message);
      } else {
        console.error("Unexpected error:", err);
      }
    }
  }

  return (
    <>
      <div>
        <div>
          <label htmlFor="username">Username</label>
          <input
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            id="username"
            name="username"
          />
          <label htmlFor="email">Email</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            type="text"
            id="email"
            name="email"
          />
          <label htmlFor="password">password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            id="password"
            name="password"
          />
          <button onClick={submitHandler} type="submit">
            submit
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
