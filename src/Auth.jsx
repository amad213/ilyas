import { useState } from "react";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from "firebase/auth";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  const signup = async (e) => {
    e.preventDefault();
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      setUser(res.user);
      setMessage("✅ Signup successful!");
    } catch (err) {
      setMessage(err.message);
    }
  };

  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      setUser(res.user);
      setMessage("✅ Login successful!");
    } catch (err) {
      setMessage(err.message);
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
    setMessage("👋 Logged out");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-80">
        <h1 className="text-2xl font-bold mb-6 text-center">Firebase Auth</h1>

        {!user ? (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 mb-4 border rounded-md focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 mb-4 border rounded-md focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={login}
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 mb-2"
            >
              Login
            </button>
            <button
              onClick={signup}
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
            >
              Sign Up
            </button>
          </>
        ) : (
          <>
            <p className="mb-4 text-center">Welcome, {user.email}</p>
            <button
              onClick={logout}
              className="w-full bg-red-600 text-white py-2 rounded-md hover:bg-red-700"
            >
              Logout
            </button>
          </>
        )}

        {message && <p className="mt-4 text-sm text-center">{message}</p>}
      </div>
    </div>
  );
}
