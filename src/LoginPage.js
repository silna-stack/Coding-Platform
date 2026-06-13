import { useState } from "react";
import { motion } from "framer-motion";

export default function LoginPage({ setLoggedIn }) {
  const [isLogin, setIsLogin] = useState(true);

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center overflow-hidden relative">

      {/* Animated Background Glow */}
      <div className="absolute w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>

      <div className="absolute w-72 h-72 bg-pink-500/20 rounded-full blur-3xl bottom-10 right-10 animate-pulse"></div>

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-20 right-32 text-6xl opacity-20"
      >
        💻
      </motion.div>

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-24 left-24 text-6xl opacity-20"
      >
        ⚡
      </motion.div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-[90%] max-w-md bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl shadow-[0_0_50px_rgba(0,255,255,0.15)] p-8 text-white relative"
      >

        {/* Logo */}
        <div className="text-center mb-8">

          <motion.h1
            animate={{
              backgroundPosition: ["0%", "100%", "0%"]
            }}
            transition={{
              duration: 6,
              repeat: Infinity
            }}
            className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 bg-[length:200%_200%] bg-clip-text text-transparent"
          >
            AI Coding Platform
          </motion.h1>

          <p className="text-gray-300 mt-3">
            {isLogin
              ? "Welcome back coder 🚀"
              : "Create your developer account ⚡"}
          </p>

        </div>

        {/* FORM */}
        <div className="space-y-5">

          {!isLogin && (
            <motion.input
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              type="text"
              placeholder="Full Name"
              className="w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-cyan-400 transition"
            />
          )}

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-cyan-400 transition"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-pink-400 transition"
          />

          {!isLogin && (
            <motion.input
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              type="password"
              placeholder="Confirm Password"
              className="w-full bg-black/30 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-purple-400 transition"
            />
          )}

          {/* Forgot Password */}
          {isLogin && (
            <div className="flex justify-end">
              <button className="text-sm text-cyan-300 hover:text-cyan-200 transition">
                Forgot Password?
              </button>
            </div>
          )}

          {/* Button */}
          <motion.button
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => setLoggedIn(true)}
  className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition shadow-xl font-semibold text-lg"
>
  {isLogin ? "Login" : "Create Account"}
</motion.button>

        </div>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">

          <div className="flex-1 h-[1px] bg-white/10"></div>

          <span className="text-gray-400 text-sm">
            OR
          </span>

          <div className="flex-1 h-[1px] bg-white/10"></div>

        </div>

        {/* Social Login */}
        <div className="grid grid-cols-2 gap-4">

          <motion.button
            whileHover={{ scale: 1.03 }}
            className="bg-white/10 border border-white/10 rounded-2xl py-3 hover:bg-white/20 transition"
          >
            🔵 Google
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03 }}
            className="bg-white/10 border border-white/10 rounded-2xl py-3 hover:bg-white/20 transition"
          >
            ⚫ GitHub
          </motion.button>

        </div>

        {/* Toggle */}
        <div className="text-center mt-8">

          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-cyan-300 hover:text-pink-300 transition"
          >
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Login"}
          </button>

        </div>

      </motion.div>

    </div>
  );
}
