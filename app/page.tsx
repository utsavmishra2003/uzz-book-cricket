"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#0f1021] text-white flex flex-col items-center justify-center px-6">
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-6xl font-bold mb-4">
          uzz.
        </h1>

        <p className="text-gray-300 text-lg mb-10">
          Don’t just hang. Connect.
        </p>

        <div className="bg-[#1d1f3a] p-6 rounded-3xl w-[320px] shadow-2xl">
          
          <p className="text-sm text-orange-300 mb-2">
            Zi says
          </p>

          <h2 className="text-2xl font-semibold mb-4">
            Book Cricket
          </h2>

          <p className="text-gray-400 mb-8">
            Alright. Let’s see who peaks early and collapses emotionally.
          </p>

          <button
            onClick={() => router.push("/game")}
            className="w-full bg-orange-500 hover:bg-orange-400 transition-all py-3 rounded-2xl font-semibold"
          >
            Start Session
          </button>
        </div>
      </motion.div>
    </main>
  );
}