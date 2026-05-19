"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const personalities = {
  dominant: [
    "Zi: You’re getting arrogant now.",
    "Zi: Calm down superstar.",
    "Zi: This confidence will age badly.",
  ],

  mocking: [
    "Zi: That was painful to witness.",
    "Zi: Generational collapse.",
    "Zi: Skill issue detected.",
  ],

  nervous: [
    "Zi: Okay wait you're actually cooking.",
    "Zi: This is becoming statistically concerning.",
    "Zi: I may have underestimated you.",
  ],

  hype: [
    "Zi: CROWD GOES WILD.",
    "Zi: Cinema innings.",
    "Zi: Aura farming in real time.",
  ],
};

const reactions = [
  "Zi: Ooo. Strong start.",
  "Zi: That felt suspiciously lucky.",
  "Zi: Somebody practiced this emotionally.",
  "Zi: This innings has plot armor.",
  "Zi: Collapse incoming. I can feel it.",
  "Zi: That page carried your career.",
  "Zi: We’re witnessing generational talent.",
  "Zi: This game just became personal.",
];
const outReactions = [
  "Zi: OUT. Career ended.",
  "Zi: That collapse needs investigation.",
  "Zi: Emotional damage confirmed.",
  "Zi: Momentum left the chat.",
  "Zi: That wicket shifted the atmosphere.",
  "Zi: The downfall was cinematic.",
  "Zi: This innings had potential. Briefly.",
  "Zi: Audience silenced.",
];

const nameReactions = [
  "You sound suspiciously competitive.",
  "You definitely argue with umpires.",
  "That name carries main character energy.",
  "You sound like someone who celebrates singles.",
  "This is either greatness or collapse.",
];

const returningPlayerReactions = [
  "Back again? Respect the addiction.",
  "Zi remembers you.",
  "You’re either improving or spiraling.",
  "Back to chase the high score?",
  "Consistency is suspicious.",
];

const memoryInsights = {
  aggressive: [
    "Zi: You always swing for glory.",
    "Zi: Patience clearly isn't your thing.",
  ],

  cautious: [
    "Zi: Playing safe again?",
    "Zi: You fear collapse more than failure.",
  ],

  dominant: [
    "Zi: Confidence is dangerous on you.",
    "Zi: You're starting to believe your own hype.",
  ],

  balanced: [
    "Zi: Surprisingly stable behavior.",
    "Zi: You're difficult to profile.",
  ],
};

export default function GamePage() {
  const speak = (text: string) => {

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.rate = 1.15;
    utterance.pitch = 1.1;

    speechSynthesis.speak(utterance);
};

  const [score, setScore] = useState(0);

  const [aiLine, setAiLine] = useState("");

  const [reaction, setReaction] = useState(
    "Zi: Tap the book to open a page."
  );

  const [mood, setMood] = useState("normal");

  const [isOut, setIsOut] = useState(false);

  const [showRecap, setShowRecap] = useState(false);

  const [streak, setStreak] = useState(0);

  const [playerStyle, setPlayerStyle] = useState("balanced");

  const [highScore, setHighScore] = useState(0);

  const [gamesPlayed, setGamesPlayed] = useState(0);

  const [matchHistory, setMatchHistory] = useState<number[]>([]);

  const [page, setPage] = useState<number | null>(null);

  const [playerName, setPlayerName] = useState("");

  const [gameStarted, setGameStarted] = useState(false);

  const [turns, setTurns] = useState(0);

  const [loadingAi, setLoadingAi] = useState(false);

  const [randomIntro] = useState(
    nameReactions[Math.floor(Math.random() * nameReactions.length)]
  );

  const getAiRecap = async () => {

    setLoadingAi(true);

    try {

      const res = await fetch("/api/zi", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        playerName,
        score,
        highScore,
        gamesPlayed,
        playerStyle,
        turns: turns + 1,
      }),
    });

    const data = await res.json();

    setAiLine(data.line);

    } catch {

      setAiLine(
        "Zi: Something broke internally. Probably your batting."
      );

    } finally {

      setLoadingAi(false);
    }
  };

  const playTurn = async () => {
    if (isOut) return;

    const pageNumber = Math.floor(Math.random() * 300) + 1;

    setPage(pageNumber);
    new Audio("/page.mp3").play();
    setTurns((prev) => prev + 1);

    let runs = pageNumber % 10;

    if (runs >= 7) {
      setPlayerStyle("aggressive");
    }

    if (turns > 6 && score < 30) {
      setPlayerStyle("cautious");
    }

    if (streak >= 3) {
      setPlayerStyle("dominant");
    }

    if (runs >= 6) {
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }

    if (runs === 0) {
      const randomOut =
        outReactions[Math.floor(Math.random() * outReactions.length)];

      setReaction(randomOut);
      new Audio("/out.mp3").play();
      speechSynthesis.cancel();
      speak(randomOut);

      setMood("angry");

      setIsOut(true);

      const updatedGames = gamesPlayed + 1;

      setGamesPlayed(updatedGames);

      localStorage.setItem(
        "gamesPlayed",
        updatedGames.toString()
      );
      const updatedHistory = [score, ...matchHistory].slice(0, 5);

      setMatchHistory(updatedHistory);

      localStorage.setItem(
        "matchHistory",
        JSON.stringify(updatedHistory)
      );

      if (score >= highScore) {
        setHighScore(score);

        localStorage.setItem(
        "highScore",
        score.toString()
        );
      }
      await getAiRecap();
      setTimeout(() => {
        setShowRecap(true);
      }, 1500);

      return;
    }

    setScore(score + runs);

    if (streak >= 2) {
      const comboLine =
        "Zi: Alright calm down, this is getting suspicious.";

      setReaction(comboLine);

      speak(comboLine);

      return;
    }

    let selectedPool = personalities.mocking;

    if (score > 70) {
      selectedPool = personalities.nervous;
    }

    if (streak >= 2) {
      selectedPool = personalities.hype;
    }

    if (runs <= 2) {
      selectedPool = personalities.mocking;
    }

    if (playerStyle === "dominant") {
      selectedPool = personalities.nervous;
    }

    if (playerStyle === "cautious") {
      selectedPool = personalities.dominant;
    }

    if (playerStyle === "aggressive") {
      selectedPool = personalities.hype;
    }

    const chosenReaction =
      selectedPool[
      Math.floor(Math.random() * selectedPool.length)
      ];

    setReaction(chosenReaction);

    speak(chosenReaction);
  };

  useEffect(() => {
    const savedHighScore = localStorage.getItem("highScore");
    const savedGames = localStorage.getItem("gamesPlayed");
    const savedName = localStorage.getItem("playerName");
    const savedHistory = localStorage.getItem("matchHistory");

    if (savedHistory) {
      setMatchHistory(JSON.parse(savedHistory));
    }

    if (savedName) {
      setPlayerName(savedName);
    }

    if (savedHighScore) {
      setHighScore(Number(savedHighScore));
    }

    if (savedGames) {
      setGamesPlayed(Number(savedGames));
    }
  }, []);

  if (!gameStarted) {
    return (
      <main className="min-h-screen bg-[#0f1021] text-white flex items-center justify-center px-6">
        <div className="bg-[#1d1f3a] p-8 rounded-3xl w-[340px] shadow-2xl">
          <h1 className="text-3xl font-bold mb-2">Hey.</h1>

          <p className="text-orange-300 mb-6">
            {gamesPlayed > 0
              ? "Zi remembers you."
              : "Zi wants to know who’s playing."}
          </p>

          <input
            type="text"
            placeholder="Enter your name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            className="w-full bg-[#2b2d4d] text-white px-4 py-3 rounded-2xl outline-none mb-6"
          />

          {gamesPlayed > 0 && (
            <p className="text-gray-400 mb-4">
              {
                returningPlayerReactions[
                  Math.floor(
                    Math.random() *
                    returningPlayerReactions.length
                  )
                ]
              }
            </p>
          )}
          
          {playerName && (
            <p className="text-gray-300 mb-6">
              Zi: {playerName}? {randomIntro}
            </p>
          )}

          <button
            onClick={() => {
              localStorage.setItem("playerName", playerName);
              speak(`Alright ${playerName}, let's begin.`);
              setGameStarted(true);
            }}
            disabled={!playerName}
            className={`w-full py-3 rounded-2xl font-semibold ${
              playerName
                ? "bg-orange-500 hover:bg-orange-400"
                : "bg-gray-700"
            }`}
          >
            Start Match
          </button>
        </div>
      </main>
    );
  }

  let verdict = "";

  if (score < 20) {
    verdict = "Started with confidence. Ended with confusion.";
  } else if (score < 50) {
    verdict = "Respectable innings. Mildly unstable.";
  } else if (score < 100) {
    verdict = "Main character performance.";
  } else {
    verdict = "Statistically suspicious performance.";
  }

  if (turns <= 3) {
    verdict += " Career ended disturbingly fast.";
  }

  if (score > 70 && turns < 8) {
    verdict += " Zi suspects witchcraft.";
  }

  if (showRecap) {
    return (
      <main className="min-h-screen bg-[#0f1021] text-white flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#1d1f3a] p-8 rounded-3xl w-[340px] shadow-2xl text-center"
        >
          <div className="w-20 h-20 rounded-full bg-orange-400 mx-auto mb-6 shadow-[0_0_40px_rgba(251,146,60,0.8)]" />

          <h1 className="text-3xl font-bold mb-4">
            Zi’s Match Report
          </h1>

          <p className="text-orange-300 mb-2">
            {playerName}
          </p>

          <div className="text-6xl font-bold mb-6">
            {score}
          </div>
          <p className="text-gray-400 mb-2">
            High Score: {highScore}
          </p>

          <p className="text-gray-400 mb-6">
            Games Played: {gamesPlayed}
          </p>

          <p className="text-gray-400 mb-2">
            Playstyle: {playerStyle}
          </p>

          <div className="mb-6">
            <p className="text-orange-300 mb-2">
              Recent Scores
            </p>

            <div className="flex gap-2 justify-center flex-wrap">
              {matchHistory.map((match, index) => (
                <div
                    key={index}
                    className="bg-[#2b2d4d] px-3 py-2 rounded-xl text-sm"
                >
                    {match}
                </div>
              ))} 
            </div>
          </div>
          
          <p className="text-orange-300 mb-4">
            {
              memoryInsights[
                playerStyle as keyof typeof memoryInsights
              ][
                Math.floor(
                  Math.random() *
                  memoryInsights[
                    playerStyle as keyof typeof memoryInsights
                  ].length
                )
              ]
            }
          </p>
          
          {loadingAi && (
            <p className="text-orange-300 mb-4 animate-pulse">
              Zi is preparing the match report...
            </p>
          )}

          {aiLine && (
            <p className="text-orange-300 mb-4">
            {aiLine}
            </p>
          )}  

          <p className="text-gray-300 mb-6">
            {verdict}
          </p>

          <button
            onClick={() => {
              setScore(0);
              setPage(null);
              setIsOut(false);
              setMood("normal");
              setShowRecap(false);
              setReaction("Zi: Redemption arc begins.");
              setTurns(0);
              setStreak(0);
            }}
            className="w-full bg-orange-500 hover:bg-orange-400 py-3 rounded-2xl font-semibold"
          >
            Play Again
          </button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0f1021] text-white flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#1d1f3a] p-8 rounded-3xl w-[340px] shadow-2xl text-center"
      >
        <motion.div
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className={`w-20 h-20 rounded-full mx-auto mb-6 ${
            mood === "angry"
              ? "bg-red-500 shadow-[0_0_40px_rgba(239,68,68,0.8)]"
              : "bg-orange-400 shadow-[0_0_40px_rgba(251,146,60,0.8)]"
          }`}
        />

        <h1 className="text-3xl font-bold mb-2">
          Book Cricket
        </h1>

        <p className="text-orange-300 mb-6">
          {reaction}
        </p>

        <motion.div
          key={score}
          initial={{ scale: 1.4, opacity: 0.5 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="text-6xl font-bold mb-8"
        >
          {score}
        </motion.div>

        {page && (
          <p className="text-gray-400 mb-6">
            Opened Page: {page}
          </p>
        )}

        <button
          onClick={playTurn}
          disabled={isOut}
          className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all ${
            isOut
              ? "bg-gray-700 cursor-not-allowed"
              : "bg-orange-500 hover:bg-orange-400"
          }`}
        >
          {isOut ? "Innings Over" : "Open Book"}
        </button>

        <button
          onClick={() => {
            setScore(0);
            setPage(null);
            setIsOut(false);
            setMood("normal");
            setReaction("Zi: Redemption arc begins.");
            setTurns(0);
            setStreak(0);
          }}
          className="mt-4 w-full border border-orange-400 text-orange-300 py-3 rounded-2xl"
        >
          Restart
        </button>
      </motion.div>
    </main>
  );
}