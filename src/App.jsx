// // Neon Memory — Single-file React component (Ready for Vite / Create React App)
// // Instructions (English + Hindi):
// // 1) This is a single-file React component. Put this file as src/App.jsx in a Vite/CRA project.
// // 2) Tailwind CSS is used for styling. If you don't have Tailwind set up, I included fallback CSS in the component.
// // 3) To run: create vite app -> install dependencies -> add Tailwind (optional) -> paste this file as App.jsx -> npm run dev.
// // 4) अगर आप चाहते हैं कि मैं पूरा project zip कर दूं या Tailwind न use करूं, तो बताइए — मैं तैयार हूँ।

// import React, { useEffect, useMemo, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const EMOJIS = [
//   "🚀","🌟","👾","🎮","💎","🔥","✨","🪐","🎯","🎵","🍕","🐱",
// ];

// function shuffle(array) {
//   const a = array.slice();
//   for (let i = a.length - 1; i > 0; i--) {
//     const j = Math.floor(Math.random() * (i + 1));
//     [a[i], a[j]] = [a[j], a[i]];
//   }
//   return a;
// }

// export default function App() {
//   const [size, setSize] = useState(4); // 4x4 grid
//   const [cards, setCards] = useState([]);
//   const [flipped, setFlipped] = useState([]);
//   const [matched, setMatched] = useState([]);
//   const [moves, setMoves] = useState(0);
//   const [time, setTime] = useState(0);
//   const [running, setRunning] = useState(false);
//   const [showWin, setShowWin] = useState(false);

//   useEffect(() => {
//     initGame(size);
//     // eslint-disable-next-line
//   }, []);

//   useEffect(() => {
//     let t;
//     if (running) {
//       t = setInterval(() => setTime((s) => s + 1), 1000);
//     }
//     return () => clearInterval(t);
//   }, [running]);

//   useEffect(() => {
//     if (matched.length === cards.length && cards.length > 0) {
//       setRunning(false);
//       setShowWin(true);
//     }
//   }, [matched, cards]);

//   function initGame(gridSize = 4) {
//     const pairs = (gridSize * gridSize) / 2;
//     const chosen = EMOJIS.slice(0, pairs);
//     const doubled = shuffle([...chosen, ...chosen]);
//     const prepared = doubled.map((emoji, i) => ({ id: i, emoji }));
//     setCards(prepared);
//     setFlipped([]);
//     setMatched([]);
//     setMoves(0);
//     setTime(0);
//     setRunning(false);
//     setShowWin(false);
//   }

//   function onCardClick(index) {
//     if (!running) setRunning(true);
//     if (flipped.includes(index) || matched.includes(index)) return;
//     if (flipped.length === 2) return;

//     const newFlipped = [...flipped, index];
//     setFlipped(newFlipped);

//     if (newFlipped.length === 2) {
//       setMoves((m) => m + 1);
//       const [a, b] = newFlipped;
//       if (cards[a].emoji === cards[b].emoji) {
//         setTimeout(() => {
//           setMatched((mm) => [...mm, a, b]);
//           setFlipped([]);
//         }, 700);
//       } else {
//         setTimeout(() => setFlipped([]), 900);
//       }
//     }
//   }

//   const gridTemplate = useMemo(() => ({ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }), [size]);

//   function changeSize(newSize) {
//     setSize(newSize);
//     initGame(newSize);
//   }

//   function restart() {
//     initGame(size);
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-black p-6 text-white">
//       <div className="w-full max-w-4xl">
//         <header className="flex items-center justify-between mb-6">
//           <div>
//             <h1 className="text-3xl font-extrabold tracking-tight">Neon Memory</h1>
//             <p className="text-sm text-slate-300">Match pairs. Fast, flashy & fun ✨</p>
//           </div>
//           <div className="flex items-center gap-3">
//             <div className="text-sm text-slate-300 text-right">
//               <div>Moves: <span className="font-semibold text-white">{moves}</span></div>
//               <div>Time: <span className="font-semibold text-white">{time}s</span></div>
//             </div>
//             <button onClick={restart} className="px-4 py-2 bg-gradient-to-r from-pink-500 to-yellow-400 text-black rounded-lg shadow-lg font-semibold">Restart</button>
//           </div>
//         </header>

//         <div className="controls flex items-center gap-3 mb-4">
//           <label className="text-sm text-slate-300">Grid:</label>
//           {[2,3,4].map((g) => (
//             <button key={g} onClick={() => changeSize(g)} className={`px-3 py-1 rounded-md font-medium ${size===g? 'bg-white text-black':'bg-slate-800 text-slate-300'}`}>{g}x{g}</button>
//           ))}
//         </div>

//         <main>
//           <div style={gridTemplate} className="grid gap-4">
//             {cards.map((c, i) => {
//               const isFlipped = flipped.includes(i) || matched.includes(i);
//               return (
//                 <div key={c.id} className="aspect-square">
//                   <motion.button
//                     onClick={() => onCardClick(i)}
//                     layout
//                     whileTap={{ scale: 0.97 }}
//                     className={`w-full h-full relative rounded-2xl shadow-lg overflow-hidden transform-gpu`}
//                     aria-label={`card-${i}`}
//                   >
//                     <div className={`absolute inset-0 transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}>
//                       {/* Front (backside design) */}
//                       <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-700 to-slate-800 p-3 rounded-2xl border border-slate-700 ${isFlipped ? 'hidden' : ''}`}>
//                         <div className="text-2xl">❓</div>
//                       </div>

//                       {/* Back (emoji) */}
//                       <div className={`absolute inset-0 flex items-center justify-center p-3 rounded-2xl ${isFlipped ? '' : 'hidden'}`}>
//                         <motion.div initial={{ scale:0.6, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ type:'spring', stiffness:300 }} className={`text-4xl select-none`}>{c.emoji}</motion.div>
//                       </div>
//                     </div>
//                   </motion.button>
//                 </div>
//               );
//             })}
//           </div>
//         </main>

//         <AnimatePresence>
//           {showWin && (
//             <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} className="mt-6 bg-gradient-to-r from-emerald-500 to-teal-400 text-black p-4 rounded-2xl shadow-2xl">
//               <h2 className="text-2xl font-bold">You won! 🎉</h2>
//               <p className="mt-1">Time: <strong>{time}s</strong> • Moves: <strong>{moves}</strong></p>
//               <div className="mt-3 flex gap-2">
//                 <button onClick={() => { setShowWin(false); restart(); }} className="px-4 py-2 bg-white rounded-md font-semibold">Play again</button>
//                 <button onClick={() => { setShowWin(false); }} className="px-4 py-2 bg-black/20 rounded-md">Close</button>
//               </div>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         <footer className="mt-6 text-sm text-slate-400">
//           Tip: Try 3x3 for a quick game, 4x4 for a challenge. Designed for quick fun and visual polish.
//         </footer>
//       </div>

//       {/* Fallback CSS (in case Tailwind not configured) */}
//       <style jsx>{`
//         .rotate-y-180{ transform: rotateY(180deg); }
//         button[aria-label^="card-"]{ perspective: 1000px; }
//       `}</style>
//     </div>
//   );
// }


// Neon Memory — Single-file React component (Ready for Vite / Create React App)
// Instructions (English + Hindi):
// 1) This is a single-file React component. Put this file as src/App.jsx in a Vite/CRA project.
// 2) Tailwind CSS is used for styling. If you don't have Tailwind set up, I included fallback CSS in the component.
// 3) To run: create vite app -> install dependencies -> add Tailwind (optional) -> paste this file as App.jsx -> npm run dev.
// 4) अगर आप चाहते हैं कि मैं पूरा project zip कर दूं या Tailwind न use करूं, तो बताइए — मैं तैयार हूँ।

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EMOJIS = [
  "🚀","🌟","👾","🎮","💎","🔥","✨","🪐","🎯","🎵","🍕","🐱",
];

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function App() {
  const [size, setSize] = useState(4); // 4x4 grid
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const [showWin, setShowWin] = useState(false);

  useEffect(() => {
    initGame(size);
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    let t;
    if (running) {
      t = setInterval(() => setTime((s) => s + 1), 1000);
    }
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      setRunning(false);
      setShowWin(true);
    }
  }, [matched, cards]);

  function initGame(gridSize = 4) {
    const pairs = (gridSize * gridSize) / 2;
    const chosen = EMOJIS.slice(0, pairs);
    const doubled = shuffle([...chosen, ...chosen]);
    const prepared = doubled.map((emoji, i) => ({ id: i, emoji }));
    setCards(prepared);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setTime(0);
    setRunning(false);
    setShowWin(false);
  }

  function onCardClick(index) {
    if (!running) setRunning(true);
    if (flipped.includes(index) || matched.includes(index)) return;
    if (flipped.length === 2) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = newFlipped;
      if (cards[a].emoji === cards[b].emoji) {
        setTimeout(() => {
          setMatched((mm) => [...mm, a, b]);
          setFlipped([]);
        }, 700);
      } else {
        setTimeout(() => setFlipped([]), 900);
      }
    }
  }

  const gridTemplate = useMemo(() => ({ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }), [size]);

  function changeSize(newSize) {
    setSize(newSize);
    initGame(newSize);
  }

  function restart() {
    initGame(size);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-900 to-black p-6 text-white">
      <div className="w-full max-w-4xl">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Neon Memory</h1>
            <p className="text-sm text-slate-300">“Match pairs! Game fast hai, flashy bhi hai, aur full fun experience deta hai.” ✨</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-300 text-right">
              <div>Moves: <span className="font-semibold text-white">{moves}</span></div>
              <div>Time: <span className="font-semibold text-white">{time}s</span></div>
            </div>
            <button onClick={restart} className="px-4 py-2 bg-gradient-to-r from-pink-500 to-yellow-400 text-black rounded-lg shadow-lg font-semibold">Restart</button>
          </div>
        </header>

        <div className="controls flex items-center gap-3 mb-4">
          <label className="text-sm text-slate-300">Grid:</label>
          {[2,3,4].map((g) => (
            <button key={g} onClick={() => changeSize(g)} className={`px-3 py-1 rounded-md font-medium ${size===g? 'bg-white text-black':'bg-slate-800 text-slate-300'}`}>{g}x{g}</button>
          ))}
        </div>

        <main>
          <div style={gridTemplate} className="grid gap-4">
            {cards.map((c, i) => {
              const isFlipped = flipped.includes(i) || matched.includes(i);
              return (
                <div key={c.id} className="aspect-square">
                  <motion.button
                    onClick={() => onCardClick(i)}
                    layout
                    whileTap={{ scale: 0.97 }}
                    className={`w-full h-full relative rounded-2xl shadow-lg overflow-hidden transform-gpu`}
                    aria-label={`card-${i}`}
                  >
                    <div className={`absolute inset-0 transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}>
                      {/* Front (backside design) */}
                      <div className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-700 to-slate-800 p-3 rounded-2xl border border-slate-700 ${isFlipped ? 'hidden' : ''}`}>
                        <div className="text-2xl">❓</div>
                      </div>

                      {/* Back (emoji) */}
                      <div className={`absolute inset-0 flex items-center justify-center p-3 rounded-2xl ${isFlipped ? '' : 'hidden'}`}>
                        <motion.div initial={{ scale:0.6, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ type:'spring', stiffness:300 }} className={`text-4xl select-none`}>{c.emoji}</motion.div>
                      </div>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </main>

        <AnimatePresence>
          {showWin && (
            <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} className="mt-6 bg-gradient-to-r from-emerald-500 to-teal-400 text-black p-4 rounded-2xl shadow-2xl">
              <h2 className="text-2xl font-bold">You won! 🎉</h2>
              <p className="mt-1">Time: <strong>{time}s</strong> • Moves: <strong>{moves}</strong></p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => { setShowWin(false); restart(); }} className="px-4 py-2 bg-white rounded-md font-semibold">Play again</button>
                <button onClick={() => { setShowWin(false); }} className="px-4 py-2 bg-black/20 rounded-md">Close</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="mt-6 text-sm text-slate-400">
         “Tip: 3x3 fast game ke liye best hai, aur 4x4 thoda challenge dene ke liye. Game quick fun aur smooth look ke liye hi banaya gaya hai.”
        </footer>
      </div>

      {/* Fallback CSS (in case Tailwind not configured) */}
      <style jsx>{`
        .rotate-y-180{ transform: rotateY(180deg); }
        button[aria-label^="card-"]{ perspective: 1000px; }
      `}</style>
    </div>
  );
}
