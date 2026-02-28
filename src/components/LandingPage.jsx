import { motion } from "framer-motion";

const text = "Welcome to ChatSphere AI ";

export default function LandingPage({ onEnter }) {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between overflow-hidden relative">

      {/* Animated Background Glow */}
      <div className="absolute w-[600px] h-[600px] bg-cyan-500/20 blur-[150px] rounded-full top-[-200px] left-[-200px] animate-pulse"></div>
      <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[150px] rounded-full bottom-[-200px] right-[-200px] animate-pulse"></div>

      {/* Center Content */}
      <div className="flex flex-col items-center justify-center flex-1 px-6 text-center min-w-[300px]">

        <div className="backdrop-blur-xl bg-white/5 border border-cyan-400/20 rounded-3xl p-10 shadow-2xl shadow-cyan-500/20 max-w-2xl w-full">

          {/* Animated Letter-by-letter Title */}
          <h1 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent flex flex-wrap justify-center">
            {text.split("").map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-gray-400 mb-8 text-lg"
          >
            A modern AI chat experience powered by large language models.
            Fast. Intelligent. Minimal.
          </motion.p>

          <motion.button
            onClick={onEnter}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/30 transition-all duration-300"
          >
            Enter Chat
          </motion.button>

        </div>
      </div>

      {/* Footer */}
      <div className="text-center py-6 border-t border-white/10 text-gray-400 text-sm">
        Contact the Developer:{" "}
        <a
          href="mailto:utkarzz1705@gmail.com"
          className="text-cyan-400 hover:text-cyan-300 transition"
        >
          utkarzz1705@gmail.com
        </a>
      </div>

    </div>
  );
}