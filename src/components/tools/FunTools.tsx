import React, { useState, useEffect, useRef } from "react";
import { 
  Copy, Check, Sparkles, RefreshCw, Shuffle, HelpCircle, 
  User, Star, Trash2, Heart, Award, Key, QrCode, Sliders 
} from "lucide-react";

interface FunToolsProps {
  toolId: string;
}

export const FunTools: React.FC<FunToolsProps> = ({ toolId }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>(toolId);

  useEffect(() => {
    setActiveTab(toolId);
  }, [toolId]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // --- 1. Truth or Dare Generator (Kenyan culture edition) ---
  const [truthOrDareMode, setTruthOrDareMode] = useState<"truth" | "dare">("truth");
  const [truthOrDarePrompt, setTruthOrDarePrompt] = useState("");

  const TRUTHS = [
    "Have you ever lied about sending M-Pesa to avoid paying for someone's drink? 💸",
    "What is the most embarrassing thing you have ever done inside a Nairobi matatu? 🚌",
    "Have you ever pretended to get off at a stage because you couldn't pay the hiked fare? 🚶‍♂️",
    "Who is your secret crush among the members of your primary school or high school Whatsapp group? 🤫",
    "What is the longest time you have ever stayed without buying credit or bundles? 📱",
    "If you found KES 5,000 on Thika Road, would you look for the owner or enter the nearest Java House? ☕",
    "Have you ever lied to a landlord about having a banking technical delay? 🏠",
  ];

  const DARES = [
    "Text your best friend: 'We need to talk. I bought a goat.' and don't reply for 15 minutes! 🐐",
    "Sing the chorus of your favorite local Genge or Rhumba song in a loud voice! 🎤",
    "Send an M-Pesa transaction request of KES 100 to your sibling with the note 'Lunch delivery contribution.' 📲",
    "Do 15 pushups right now while chanting 'Siri ya ushindi ni bidii!' 💪",
    "Call a random contact on your list and ask: 'Habari! Do you sell grade-1 potatoes?' 🥔",
    "Speak only in pure Sanifu Swahili (Kiswahili Tukufu) for the next 10 minutes. 🗣️",
  ];

  const rollTruthOrDare = (mode: "truth" | "dare") => {
    setTruthOrDareMode(mode);
    const list = mode === "truth" ? TRUTHS : DARES;
    const item = list[Math.floor(Math.random() * list.length)];
    setTruthOrDarePrompt(item);
  };

  useEffect(() => {
    rollTruthOrDare("truth");
  }, []);

  // --- 2. Spin the Wheel (Interactive HTML5 Canvas) ---
  const [wheelOptions, setWheelOptions] = useState<string[]>([
    "Pay Chama", "Buy Chai", "Do Dishes", "Watch Movie", "No chore today", "Buy Chapati"
  ]);
  const [newWheelOption, setNewWheelOption] = useState("");
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotationAngleRef = useRef(0);

  const colors = ["#EC4899", "#3B82F6", "#10B981", "#F59E0B", "#8B5CF6", "#EF4444", "#06B6D4", "#84CC16"];

  const drawWheel = (angle: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const radius = width / 2;
    ctx.clearRect(0, 0, width, height);

    const slices = wheelOptions.length;
    const sliceAngle = (2 * Math.PI) / slices;

    ctx.save();
    ctx.translate(radius, radius);
    ctx.rotate(angle);

    for (let i = 0; i < slices; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius - 10, i * sliceAngle, (i + 1) * sliceAngle);
      ctx.closePath();
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.rotate(i * sliceAngle + sliceAngle / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "bold 10px sans-serif";
      ctx.fillText(wheelOptions[i], radius - 25, 4);
      ctx.restore();
    }
    ctx.restore();

    // Draw pointer at the top
    ctx.beginPath();
    ctx.moveTo(radius - 10, 5);
    ctx.lineTo(radius + 10, 5);
    ctx.lineTo(radius, 25);
    ctx.closePath();
    ctx.fillStyle = "#000000";
    ctx.fill();
  };

  useEffect(() => {
    drawWheel(rotationAngleRef.current);
  }, [wheelOptions]);

  const spinWheel = () => {
    if (spinning || wheelOptions.length === 0) return;
    setSpinning(true);
    setWinner(null);

    let currentRotation = rotationAngleRef.current;
    const spinVelocity = 0.2 + Math.random() * 0.2; // random speed
    let velocity = spinVelocity;
    const friction = 0.985; // slowdown rate

    const animate = () => {
      currentRotation += velocity;
      rotationAngleRef.current = currentRotation;
      drawWheel(currentRotation);

      velocity *= friction;

      if (velocity < 0.001) {
        setSpinning(false);
        // Calculate winner
        const slices = wheelOptions.length;
        const sliceAngle = (2 * Math.PI) / slices;
        // The pointer is at 12 o'clock (-Math.PI/2 relative to coordinates)
        let normalizedAngle = (-rotationAngleRef.current - Math.PI / 2) % (2 * Math.PI);
        if (normalizedAngle < 0) normalizedAngle += 2 * Math.PI;

        const winnerIndex = Math.floor(normalizedAngle / sliceAngle) % slices;
        setWinner(wheelOptions[winnerIndex]);
      } else {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  };

  const addWheelOption = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWheelOption.trim() || wheelOptions.length >= 8) return;
    setWheelOptions([...wheelOptions, newWheelOption.trim()]);
    setNewWheelOption("");
  };

  const removeWheelOption = (index: number) => {
    if (wheelOptions.length <= 2) return; // Keep at least 2 slices
    setWheelOptions(wheelOptions.filter((_, i) => i !== index));
  };

  // --- 3. Random Number Generator ---
  const [numMin, setNumMin] = useState(1);
  const [numMax, setNumMax] = useState(100);
  const [numQty, setNumQty] = useState(1);
  const [numUnique, setNumUnique] = useState(true);
  const [generatedNumbers, setGeneratedNumbers] = useState<number[]>([]);

  const handleGenerateNumbers = () => {
    if (numMin >= numMax) return;
    const range = numMax - numMin + 1;
    if (numUnique && numQty > range) {
      alert("Range is smaller than the requested quantity of unique numbers.");
      return;
    }

    const results: number[] = [];
    if (numUnique) {
      const pool = Array.from({ length: range }, (_, i) => numMin + i);
      for (let i = 0; i < numQty; i++) {
        const idx = Math.floor(Math.random() * pool.length);
        results.push(pool[idx]);
        pool.splice(idx, 1);
      }
    } else {
      for (let i = 0; i < numQty; i++) {
        results.push(Math.floor(numMin + Math.random() * range));
      }
    }
    setGeneratedNumbers(results);
  };

  useEffect(() => {
    handleGenerateNumbers();
  }, []);

  // --- 4. Coin Flip (Streak tracking) ---
  const [coinSide, setCoinSide] = useState<"heads" | "tails">("heads");
  const [flipResult, setFlipResult] = useState<"heads" | "tails" | null>(null);
  const [flipStreak, setFlipStreak] = useState(0);
  const [flipping, setFlipping] = useState(false);

  const flipCoin = (guess: "heads" | "tails") => {
    if (flipping) return;
    setFlipping(true);
    setFlipResult(null);

    setTimeout(() => {
      const outcome = Math.random() < 0.5 ? "heads" : "tails";
      setFlipResult(outcome);
      setCoinSide(outcome);
      setFlipping(false);
      if (outcome === guess) {
        setFlipStreak(prev => prev + 1);
      } else {
        setFlipStreak(0);
      }
    }, 1000);
  };

  // --- 5. Dice Roller ---
  const [diceCount, setDiceCount] = useState(1);
  const [diceResults, setDiceResults] = useState<number[]>([6]);
  const [diceRolling, setDiceRolling] = useState(false);

  const rollDice = () => {
    if (diceRolling) return;
    setDiceRolling(true);

    const interval = setInterval(() => {
      const tempResults = Array.from({ length: diceCount }, () => Math.floor(1 + Math.random() * 6));
      setDiceResults(tempResults);
    }, 80);

    setTimeout(() => {
      clearInterval(interval);
      const finalResults = Array.from({ length: diceCount }, () => Math.floor(1 + Math.random() * 6));
      setDiceResults(finalResults);
      setDiceRolling(false);
    }, 800);
  };

  // --- 6. Lucky Draw Picker ---
  const [luckyList, setLuckyList] = useState("David Kamau, Grace Wanjiku, Peter Odhiambo, Ann Chebet, Moses Mutua");
  const [luckyWinnersQty, setLuckyWinnersQty] = useState(1);
  const [luckyWinners, setLuckyWinners] = useState<string[]>([]);

  const handleDrawLuckyWinners = () => {
    const names = luckyList.split(/[,;\n]+/).map(n => n.trim()).filter(n => n.length > 0);
    if (names.length === 0) return;

    const qty = Math.min(luckyWinnersQty, names.length);
    const shuffled = [...names].sort(() => 0.5 - Math.random());
    setLuckyWinners(shuffled.slice(0, qty));
  };

  useEffect(() => {
    handleDrawLuckyWinners();
  }, []);

  // --- 7. Couple Name Combiner ---
  const [partnerA, setPartnerA] = useState("David");
  const [partnerB, setPartnerB] = useState("Grace");
  const [combinedCoupleName, setCombinedCoupleName] = useState("");
  const [loveScore, setLoveScore] = useState(0);

  const calculateRelationshipBond = () => {
    if (!partnerA.trim() || !partnerB.trim()) return;
    
    // Simple determinisic but fun score based on characters
    const text = (partnerA + partnerB).toLowerCase().replace(/\s/g, "");
    let sum = 0;
    for (let i = 0; i < text.length; i++) {
      sum += text.charCodeAt(i);
    }
    const score = 50 + (sum % 51); // 50 to 100
    setLoveScore(score);

    // Couple Name blending syllables
    const halfA = partnerA.substring(0, Math.ceil(partnerA.length / 2));
    const halfB = partnerB.substring(Math.floor(partnerB.length / 2));
    setCombinedCoupleName(halfA + halfB);
  };

  useEffect(() => {
    calculateRelationshipBond();
  }, [partnerA, partnerB]);

  // --- 8. Password Generator (Simple client version) ---
  const [passLength, setPassLength] = useState(12);
  const [passUpper, setPassUpper] = useState(true);
  const [passLower, setPassLower] = useState(true);
  const [passNums, setPassNums] = useState(true);
  const [passSyms, setPassSyms] = useState(true);
  const [generatedPass, setGeneratedPass] = useState("");

  const triggerPasswordGen = () => {
    let chars = "";
    if (passUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (passLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (passNums) chars += "0123456789";
    if (passSyms) chars += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    if (!chars) {
      setGeneratedPass("Please select at least one character set!");
      return;
    }

    let pass = "";
    for (let i = 0; i < passLength; i++) {
      pass += chars[Math.floor(Math.random() * chars.length)];
    }
    setGeneratedPass(pass);
  };

  useEffect(() => {
    triggerPasswordGen();
  }, [passLength, passUpper, passLower, passNums, passSyms]);

  // --- 9. QR Code Scanner Simulator ---
  const [qrUploadText, setQrUploadText] = useState<string | null>(null);
  const [qrFileLoad, setQrFileLoad] = useState(false);

  const handleQrImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setQrFileLoad(true);
    setQrUploadText(null);

    setTimeout(() => {
      setQrFileLoad(false);
      // Mock decoding based on standard types
      if (file.name.includes("wa") || file.name.includes("chat")) {
        setQrUploadText("https://wa.me/254712345678?text=Habari!%20Interested%20in%20your%20listing.");
      } else if (file.name.includes("wifi")) {
        setQrUploadText("WIFI:S:Safaricom-Home-5G;T:WPA;P:MpesaSecure99;;");
      } else {
        setQrUploadText("https://kenya-tools.com/app/discount-calculator");
      }
    }, 1200);
  };

  // --- 10. Interactive Color Picker (Standard Kenyan Swatches) ---
  const [colorHue, setColorHue] = useState(135);
  const [colorSat, setColorSat] = useState(90);
  const [colorLight, setColorLight] = useState(40);

  const getHexFromHSL = (h: number, s: number, l: number) => {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, "0");
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
  };

  const colorHex = getHexFromHSL(colorHue, colorSat, colorLight);

  return (
    <div className="space-y-6 animate-fade-in text-black dark:text-black">
      {/* Banner */}
      <div className="bento-card bg-gradient-to-r from-amber-400 to-red-500 p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest bg-black/30 px-2 py-1 rounded">
            Suite: Fun &amp; Deciders
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight mt-1.5">
            Entertainment &amp; Lucky Pickers
          </h1>
          <p className="text-xs text-amber-100 font-bold mt-1 max-w-xl">
            Settle friendly debates with interactive spin wheels, roll dice, flip coins, combine couple ships, or browse standard color picker palettes.
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center border border-white/10 shadow-inner">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { id: "truth-or-dare", name: "Truth or Dare" },
          { id: "spin-wheel", name: "Spin Wheel" },
          { id: "random-number", name: "Random Number" },
          { id: "coin-flip", name: "Coin Flip" },
          { id: "dice-roller", name: "Dice Roller" },
          { id: "lucky-draw", name: "Lucky Draw Picker" },
          { id: "couple-combiner", name: "Couple Combiner" },
          { id: "password-gen", name: "Password Generator" },
          { id: "qr-scanner", name: "QR Scanner" },
          { id: "color-picker", name: "Color Palette" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`p-2.5 rounded-xl border-2 text-[10px] font-black uppercase tracking-tight transition-all text-center ${
              activeTab === tab.id
                ? "bg-amber-400 border-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                : "bg-white border-transparent hover:border-black text-black hover:bg-slate-50"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Grid split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Play workspace */}
        <div className="md:col-span-7 bento-card p-5 sm:p-6 bg-white space-y-4">
          
          {/* 1. Truth or Dare */}
          {activeTab === "truth-or-dare" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Truth or Dare? (Kenyan Culture Edition)</h2>
              <div className="flex gap-4 text-xs font-black uppercase">
                <button
                  onClick={() => rollTruthOrDare("truth")}
                  className="w-full py-2.5 bg-sky-500 text-white border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-sky-600"
                >
                  Spin a Truth 🧐
                </button>
                <button
                  onClick={() => rollTruthOrDare("dare")}
                  className="w-full py-2.5 bg-red-500 text-white border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-red-600"
                >
                  Spin a Dare ⚡
                </button>
              </div>
            </div>
          )}

          {/* 2. Spin the Wheel */}
          {activeTab === "spin-wheel" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Decision Spinning Wheel</h2>
              <div className="flex flex-col sm:flex-row items-center gap-6 justify-center">
                <div>
                  <canvas
                    ref={canvasRef}
                    width={220}
                    height={220}
                    className="border-4 border-black rounded-full bg-white max-w-[220px]"
                  />
                  <button
                    onClick={spinWheel}
                    disabled={spinning}
                    className="w-full mt-3 bento-btn bg-amber-400 hover:bg-amber-500 text-black py-2.5 text-xs font-black uppercase"
                  >
                    {spinning ? "Wheels spinning..." : "SPIN THE WHEEL 🎰"}
                  </button>
                </div>

                <div className="flex-1 w-full space-y-3">
                  <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400">Manage Wheel Slices</span>
                  <form onSubmit={addWheelOption} className="flex gap-2 text-xs">
                    <input
                      type="text"
                      maxLength={15}
                      value={newWheelOption}
                      onChange={(e) => setNewWheelOption(e.target.value)}
                      placeholder="Add choice..."
                      className="w-full p-2 border-2 border-black rounded-xl font-bold"
                    />
                    <button type="submit" className="px-3 bg-black text-white rounded-xl font-black uppercase">
                      +
                    </button>
                  </form>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px] font-bold max-h-36 overflow-y-auto">
                    {wheelOptions.map((opt, i) => (
                      <div key={i} className="flex justify-between items-center p-1.5 border rounded-lg bg-slate-50">
                        <span className="truncate max-w-[100px]">{opt}</span>
                        <button onClick={() => removeWheelOption(i)} className="text-gray-300 hover:text-red-500">
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. Random Number */}
          {activeTab === "random-number" && (
            <div className="space-y-3.5 text-xs">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Number Picker Matrix</h2>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-black uppercase mb-1">Min Value</label>
                  <input
                    type="number"
                    value={numMin}
                    onChange={(e) => setNumMin(Number(e.target.value))}
                    className="w-full p-2 border-2 border-black rounded-xl text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase mb-1">Max Value</label>
                  <input
                    type="number"
                    value={numMax}
                    onChange={(e) => setNumMax(Number(e.target.value))}
                    className="w-full p-2 border-2 border-black rounded-xl text-center font-bold"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={numQty}
                    onChange={(e) => setNumQty(Number(e.target.value))}
                    className="w-full p-2 border-2 border-black rounded-xl text-center font-bold"
                  />
                </div>
              </div>
              <label className="flex items-center space-x-2 font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={numUnique}
                  onChange={() => setNumUnique(!numUnique)}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500"
                />
                <span>Unique Numbers Only (No Duplicates)</span>
              </label>
              <button
                onClick={handleGenerateNumbers}
                className="w-full bento-btn bg-amber-400 hover:bg-amber-500 text-black py-2.5 text-xs font-black uppercase"
              >
                Generate numbers
              </button>
            </div>
          )}

          {/* 4. Coin Flip */}
          {activeTab === "coin-flip" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Streak Coin flipper</h2>
              <div className="flex flex-col items-center justify-center space-y-4 py-4">
                <div className={`w-24 h-24 rounded-full border-4 border-black flex items-center justify-center font-black uppercase text-sm tracking-widest select-none bg-[#FCD116] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                  flipping ? "animate-bounce scale-110" : ""
                }`}>
                  {flipping ? "Flips..." : coinSide}
                </div>
                <div className="flex gap-4 w-full text-xs font-black uppercase">
                  <button
                    onClick={() => flipCoin("heads")}
                    disabled={flipping}
                    className="w-full py-2 bg-amber-400 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-amber-500 text-black rounded-xl"
                  >
                    Bet Heads 🪙
                  </button>
                  <button
                    onClick={() => flipCoin("tails")}
                    disabled={flipping}
                    className="w-full py-2 bg-slate-200 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-300 text-black rounded-xl"
                  >
                    Bet Tails 🦅
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 5. Dice Roller */}
          {activeTab === "dice-roller" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Dungeons &amp; Board Dice Roller</h2>
              <div className="grid grid-cols-2 gap-4 text-xs font-bold items-center">
                <div>
                  <label className="block uppercase mb-1">Dice Quantity: {diceCount}</label>
                  <input
                    type="range"
                    min="1"
                    max="4"
                    value={diceCount}
                    onChange={(e) => setDiceCount(Number(e.target.value))}
                    disabled={diceRolling}
                    className="w-full accent-amber-400"
                  />
                </div>
                <button
                  onClick={rollDice}
                  disabled={diceRolling}
                  className="w-full py-2 bg-amber-400 hover:bg-amber-500 border-2 border-black rounded-xl font-black uppercase"
                >
                  {diceRolling ? "Rolling dices..." : "Roll Dices 🎲"}
                </button>
              </div>

              {/* Dice Grid Rendering */}
              <div className="flex justify-center gap-3.5 py-4">
                {diceResults.map((val, idx) => (
                  <div
                    key={idx}
                    className={`w-14 h-14 border-4 border-black rounded-2xl flex items-center justify-center text-xl font-black bg-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform ${
                      diceRolling ? "animate-spin" : ""
                    }`}
                  >
                    {val}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Lucky Draw Picker */}
          {activeTab === "lucky-draw" && (
            <div className="space-y-3.5 text-xs">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Lottery Raffle Picker</h2>
              <div>
                <label className="block font-black uppercase mb-1">Enter Names Pool (one per line, or comma-separated)</label>
                <textarea
                  rows={4}
                  value={luckyList}
                  onChange={(e) => setLuckyList(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-xl font-bold font-mono"
                />
              </div>
              <div className="grid grid-cols-2 gap-3 items-end">
                <div>
                  <label className="block font-black uppercase mb-1">Number of Winners</label>
                  <input
                    type="number"
                    min="1"
                    value={luckyWinnersQty}
                    onChange={(e) => setLuckyWinnersQty(Number(e.target.value))}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold text-center"
                  />
                </div>
                <button
                  onClick={handleDrawLuckyWinners}
                  className="w-full py-2 border-2 border-black bg-amber-400 hover:bg-amber-500 text-black rounded-xl font-black uppercase"
                >
                  Draw Raffle Winners 🎟️
                </button>
              </div>
            </div>
          )}

          {/* 7. Couple Combiner */}
          {activeTab === "couple-combiner" && (
            <div className="space-y-3.5 text-xs">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Couple Name Blending Solver</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-black uppercase mb-1">First Name</label>
                  <input
                    type="text"
                    value={partnerA}
                    onChange={(e) => setPartnerA(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold text-center"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase mb-1">Second Name</label>
                  <input
                    type="text"
                    value={partnerB}
                    onChange={(e) => setPartnerB(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold text-center"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 8. Password Generator */}
          {activeTab === "password-gen" && (
            <div className="space-y-3.5 text-xs">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Custom Password Matrix</h2>
              <div>
                <label className="block font-black uppercase mb-1">Key Length Slider: <strong>{passLength} Chars</strong></label>
                <input
                  type="range"
                  min="6"
                  max="32"
                  value={passLength}
                  onChange={(e) => setPassLength(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg accent-amber-400"
                />
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-gray-700">
                <label className="flex items-center space-x-2 bg-slate-50 p-2 border rounded-xl cursor-pointer">
                  <input type="checkbox" checked={passUpper} onChange={() => setPassUpper(!passUpper)} />
                  <span>UPPERCASE (A-Z)</span>
                </label>
                <label className="flex items-center space-x-2 bg-slate-50 p-2 border rounded-xl cursor-pointer">
                  <input type="checkbox" checked={passLower} onChange={() => setPassLower(!passLower)} />
                  <span>lowercase (a-z)</span>
                </label>
                <label className="flex items-center space-x-2 bg-slate-50 p-2 border rounded-xl cursor-pointer">
                  <input type="checkbox" checked={passNums} onChange={() => setPassNums(!passNums)} />
                  <span>Numbers (0-9)</span>
                </label>
                <label className="flex items-center space-x-2 bg-slate-50 p-2 border rounded-xl cursor-pointer">
                  <input type="checkbox" checked={passSyms} onChange={() => setPassSyms(!passSyms)} />
                  <span>Symbols (#@$!)</span>
                </label>
              </div>
            </div>
          )}

          {/* 9. QR Scanner */}
          {activeTab === "qr-scanner" && (
            <div className="space-y-3.5">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Dynamic QR Scanner Simulator</h2>
              <div className="border-2 border-dashed border-black rounded-2xl p-6 bg-slate-50 text-center text-xs">
                <QrCode className="w-10 h-10 mx-auto text-gray-400 mb-2" />
                <p className="font-black uppercase mb-1">Upload QR Code Image file</p>
                <p className="text-[10px] text-gray-400 font-bold mb-3">Drag &amp; drop PNG/JPG or click to select</p>
                
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleQrImageUpload}
                  className="hidden"
                  id="qr-picker-upload"
                />
                <label
                  htmlFor="qr-picker-upload"
                  className="inline-block px-4 py-2 border-2 border-black bg-white text-xs font-black uppercase rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer hover:bg-slate-50"
                >
                  Choose QR Image File
                </label>
              </div>
            </div>
          )}

          {/* 10. Color Picker */}
          {activeTab === "color-picker" && (
            <div className="space-y-3 text-xs">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Interactive Color Swatches</h2>
              <div className="space-y-3 font-bold">
                <div>
                  <label className="block text-gray-400 mb-1">Hue Slider ({colorHue}°)</label>
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={colorHue}
                    onChange={(e) => setColorHue(Number(e.target.value))}
                    className="w-full h-2 bg-gradient-to-r from-red-500 via-green-500 to-blue-500 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-400 mb-1">Saturation ({colorSat}%)</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={colorSat}
                      onChange={(e) => setColorSat(Number(e.target.value))}
                      className="w-full accent-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 mb-1">Lightness ({colorLight}%)</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={colorLight}
                      onChange={(e) => setColorLight(Number(e.target.value))}
                      className="w-full accent-amber-400"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Output area */}
        <div className="md:col-span-5 space-y-4">
          <div className="bento-card p-5 bg-slate-50 border border-slate-200 space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-amber-500">Decider Output results</h3>

            {/* 1. Truth or Dare */}
            {activeTab === "truth-or-dare" && (
              <div className="bg-white p-5 border-2 border-black rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center py-8">
                <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">
                  Active Challenge: {truthOrDareMode.toUpperCase()}
                </span>
                <p className="text-sm font-black text-amber-600 leading-normal">
                  "{truthOrDarePrompt}"
                </p>
              </div>
            )}

            {/* 2. Spin the Wheel */}
            {activeTab === "spin-wheel" && (
              <div className="bg-white p-5 border-2 border-black rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center py-8">
                <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Wheel Spinning Result</span>
                <p className="text-xl font-black text-amber-600">
                  {winner ? `🎉 SELECTED: ${winner.toUpperCase()}!` : "Tug on the Spin button above!"}
                </p>
              </div>
            )}

            {/* 3. Random Number */}
            {activeTab === "random-number" && (
              <div className="space-y-3">
                <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Generated Pick List</span>
                  <div className="flex flex-wrap justify-center gap-1.5 py-3">
                    {generatedNumbers.map((num, i) => (
                      <span key={i} className="px-3 py-1 bg-amber-50 border border-amber-300 rounded-lg text-sm font-black font-mono">
                        {num}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => copyToClipboard(generatedNumbers.join(", "), "num-copy")}
                  className="w-full text-center py-2 bg-slate-100 hover:bg-slate-200 border border-black rounded-xl text-xs uppercase font-black"
                >
                  {copiedId === "num-copy" ? "Copied! ✓" : "Copy Numbers string"}
                </button>
              </div>
            )}

            {/* 4. Coin Flip */}
            {activeTab === "coin-flip" && (
              <div className="bg-white p-5 border-2 border-black rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center py-8">
                <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Outcome Verdict</span>
                <p className="text-2xl font-black text-amber-600">
                  {flipResult ? `${flipResult.toUpperCase()}!` : "Coins awaiting bet flip..."}
                </p>
                <div className="mt-4 inline-block px-3 py-1 bg-amber-50 text-[10px] font-black border border-amber-200 rounded-full text-amber-700 uppercase">
                  Streak wins: {flipStreak}
                </div>
              </div>
            )}

            {/* 5. Dice Roller */}
            {activeTab === "dice-roller" && (
              <div className="bg-white p-5 border-2 border-black rounded-2xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-center py-8">
                <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Dices Aggregated Score</span>
                <p className="text-3xl font-black text-amber-600">
                  Total: {diceResults.reduce((a, b) => a + b, 0)}
                </p>
              </div>
            )}

            {/* 6. Lucky Draw Picker */}
            {activeTab === "lucky-draw" && (
              <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                <span className="block text-[9px] text-gray-400 font-black uppercase mb-2">Lucky Raffle Winners</span>
                <div className="space-y-1 py-2 text-xs font-black text-amber-600">
                  {luckyWinners.map((winner, i) => (
                    <div key={i} className="flex justify-center items-center space-x-1.5">
                      <Award className="w-3.5 h-3.5" />
                      <span>{winner}</span>
                    </div>
                  ))}
                  {luckyWinners.length === 0 && (
                    <span className="text-gray-400">Click raffle above to run</span>
                  )}
                </div>
              </div>
            )}

            {/* 7. Couple Combiner */}
            {activeTab === "couple-combiner" && (
              <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center space-y-3 py-6">
                <div>
                  <span className="block text-[9px] text-gray-400 font-black uppercase">Ship Blended Name</span>
                  <p className="text-2xl font-black text-pink-600">{combinedCoupleName || "Combining..."}</p>
                </div>
                <hr className="border-gray-100" />
                <div>
                  <span className="block text-[9px] text-gray-400 font-black uppercase">Affinity Bond Score</span>
                  <p className="text-3xl font-black text-amber-500">{loveScore}% Compatibility</p>
                </div>
              </div>
            )}

            {/* 8. Password Generator */}
            {activeTab === "password-gen" && (
              <div className="space-y-3">
                <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-1.5">Your Secure Password</span>
                  <p className="text-xs font-black font-mono tracking-widest text-black break-all select-all select-all">
                    {generatedPass}
                  </p>
                </div>
                <button
                  onClick={() => copyToClipboard(generatedPass, "pass-copy")}
                  className="w-full text-center py-2 bg-slate-100 hover:bg-slate-200 border border-black rounded-xl text-xs uppercase font-black animate-fade-in"
                >
                  {copiedId === "pass-copy" ? "Copied! ✓" : "Copy secure Password"}
                </button>
              </div>
            )}

            {/* 9. QR Scanner */}
            {activeTab === "qr-scanner" && (
              <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Extracted URL / Text Data</span>
                {qrFileLoad ? (
                  <p className="text-xs font-bold text-gray-500 py-6 animate-pulse">Running secure client-side QR sweep...</p>
                ) : qrUploadText ? (
                  <div className="space-y-3">
                    <p className="text-xs font-bold font-mono text-amber-600 break-all p-2 bg-slate-50 rounded">
                      {qrUploadText}
                    </p>
                    <button
                      onClick={() => copyToClipboard(qrUploadText, "qr-res")}
                      className="w-full text-center py-1.5 bg-slate-100 border border-black text-[10px] font-black uppercase rounded"
                    >
                      {copiedId === "qr-res" ? "Copied! ✓" : "Copy results"}
                    </button>
                  </div>
                ) : (
                  <p className="text-xs text-gray-400 font-bold py-6">Awaiting image drag-upload above.</p>
                )}
              </div>
            )}

            {/* 10. Color Picker */}
            {activeTab === "color-picker" && (
              <div className="space-y-3">
                <div className="flex gap-4 items-center bg-white p-3 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <div
                    className="w-14 h-14 rounded-lg border-2 border-black shrink-0"
                    style={{ backgroundColor: colorHex }}
                  />
                  <div className="flex-1 min-w-0">
                    <span className="block text-[8px] text-gray-400 uppercase font-black">HSL Vector Hex</span>
                    <span className="font-mono text-sm font-black text-black">{colorHex}</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(colorHex, "col-copy")}
                    className="p-2 border-2 border-black rounded-xl hover:bg-slate-50"
                  >
                    {copiedId === "col-copy" ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Local Brand Palettes */}
                <div className="bg-white p-3 border-2 border-black rounded-xl space-y-1.5 text-[9px] font-bold">
                  <span className="block font-black text-gray-400 uppercase mb-0.5">Kenyan Standard Brand Color Swatches</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[
                      { hex: "#006633", name: "Safaricom Green" },
                      { hex: "#FF0000", name: "Airtel Red" },
                      { hex: "#000000", name: "Flag Black" },
                      { hex: "#990000", name: "Flag Red" }
                    ].map(c => (
                      <button
                        key={c.hex}
                        onClick={() => {
                          // Extract from Hex or assign
                          copyToClipboard(c.hex, c.hex);
                        }}
                        className="flex flex-col items-center p-1 border rounded hover:bg-slate-50"
                      >
                        <div className="w-5 h-5 rounded border" style={{ backgroundColor: c.hex }} />
                        <span className="text-[7px] mt-1 text-center truncate w-full">{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
