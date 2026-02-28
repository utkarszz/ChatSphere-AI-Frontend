import { useState } from "react";
import LandingPage from "./components/LandingPage";
import ChatWindow from "./components/ChatWindow";

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered ? (
        <LandingPage onEnter={() => setEntered(true)} />
      ) : (
        <div className="min-h-screen bg-black text-white flex items-center justify-center">
          <div className="w-full max-w-4xl h-[90vh] backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl shadow-cyan-500/10 flex flex-col overflow-hidden">
            <ChatWindow />
          </div>
        </div>
      )}
    </>
  );
}