import React, { useState, useEffect, useRef } from "react";
import { 
  Copy, Check, Plus, Trash2, Play, Pause, RotateCw, 
  Save, Download, CheckSquare, ShoppingCart, ListTodo, 
  Clock, Calendar, BookOpen, Volume2 
} from "lucide-react";

interface ProductivityToolsProps {
  toolId: string;
}

export const ProductivityTools: React.FC<ProductivityToolsProps> = ({ toolId }) => {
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

  // --- 1. To-Do List Generator (with Local Storage memory) ---
  const [todos, setTodos] = useState<{ id: string; text: string; completed: boolean; priority: "low" | "medium" | "high" }[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("kt_todos");
      return saved ? JSON.parse(saved) : [
        { id: "1", text: "Buy Kericho Tea leaves and fresh milk", completed: false, priority: "high" },
        { id: "2", text: "Submit quarterly chama records to treasurer", completed: true, priority: "medium" },
        { id: "3", text: "Review Thika Road rental listing agreements", completed: false, priority: "low" }
      ];
    }
    return [];
  });
  const [newTodoText, setNewTodoText] = useState("");
  const [newTodoPriority, setNewTodoPriority] = useState<"low" | "medium" | "high">("medium");
  const [todoFilter, setTodoFilter] = useState<"all" | "active" | "completed">("all");

  useEffect(() => {
    localStorage.setItem("kt_todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    setTodos([...todos, { id: Date.now().toString(), text: newTodoText, completed: false, priority: newTodoPriority }]);
    setNewTodoText("");
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const filteredTodos = todos.filter(t => {
    if (todoFilter === "active") return !t.completed;
    if (todoFilter === "completed") return t.completed;
    return true;
  });

  // --- 2. Meeting Reminder Generator ---
  const [meetingTopic, setMeetingTopic] = useState("Weekly Chama Financial Audit");
  const [meetingDate, setMeetingDate] = useState("2026-07-25");
  const [meetingTime, setMeetingTime] = useState("14:30");
  const [meetingPlatform, setMeetingPlatform] = useState("Google Meet");
  const [meetingLink, setMeetingLink] = useState("https://meet.google.com/abc-defg-hij");
  const [meetingAgenda, setMeetingAgenda] = useState("1. Read previous minutes\n2. Share weekly deposits\n3. Select welfare committee");

  const getMeetingReminderText = () => {
    return `📢 MEETING REMINDER 📢\n\n📌 Topic: ${meetingTopic}\n📅 Date: ${meetingDate}\n🕒 Time: ${meetingTime} EAT\n📍 Venue: ${meetingPlatform}\n🔗 Join Link: ${meetingLink}\n\n📝 Agenda:\n${meetingAgenda}\n\nPlease be punctual. Thank you!`;
  };

  // --- 3. Appointment Reminder Generator ---
  const [clientName, setClientName] = useState("Grace Wanjiku");
  const [serviceProvider, setServiceProvider] = useState("Dr. Joseph Mutua (Kenyatta National Hospital)");
  const [apptStart, setApptStart] = useState("2026-07-22T10:00");
  const [apptLocation, setApptLocation] = useState("Clinic Block C, Room 14");
  const [apptNotes, setApptNotes] = useState("Remember to carry your medical history booklet and previous test results.");

  const getApptReminderText = () => {
    const formattedDate = new Date(apptStart).toLocaleDateString("en-KE", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    const formattedTime = new Date(apptStart).toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" });
    return `🔔 APPOINTMENT CONFIRMATION 🔔\n\nDear ${clientName},\n\nThis is to confirm your upcoming appointment details:\n👨‍⚕️ Provider: ${serviceProvider}\n📅 Date: ${formattedDate}\n🕒 Time: ${formattedTime} EAT\n📍 Location: ${apptLocation}\n\n📝 Notes:\n${apptNotes}\n\nIf you need to reschedule, please notify us 24 hours in advance. Thank you!`;
  };

  // --- 4. Daily Planner (hourly timeline slot writer) ---
  const [plannerSlots, setPlannerSlots] = useState<Record<string, string>>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("kt_daily_planner");
      return saved ? JSON.parse(saved) : {
        "08:00": "Nairobi CBD Office Setup",
        "10:00": "Coffee & emails review",
        "12:00": "Client progress check-in",
        "14:00": "Team brainstorming session",
        "16:00": "Review project deliverables"
      };
    }
    return {};
  });

  const handleSlotChange = (time: string, text: string) => {
    const updated = { ...plannerSlots, [time]: text };
    setPlannerSlots(updated);
    localStorage.setItem("kt_daily_planner", JSON.stringify(updated));
  };

  const clearPlanner = () => {
    setPlannerSlots({});
    localStorage.removeItem("kt_daily_planner");
  };

  // --- 5. Shopping List Budget Solver ---
  const [shoppingItems, setShoppingItems] = useState<{ id: string; name: string; qty: number; price: number; checked: boolean }[]>([
    { id: "1", name: "Premium Coffee beans", qty: 2, price: 650, checked: false },
    { id: "2", name: "Grade-1 Wheat Unga", qty: 3, price: 180, checked: true },
    { id: "3", name: "Table salt shaker", qty: 1, price: 45, checked: false }
  ]);
  const [newItemName, setNewItemName] = useState("");
  const [newItemQty, setNewItemQty] = useState(1);
  const [newItemPrice, setNewItemPrice] = useState(100);

  const addShoppingItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;
    setShoppingItems([...shoppingItems, { id: Date.now().toString(), name: newItemName, qty: newItemQty, price: newItemPrice, checked: false }]);
    setNewItemName("");
    setNewItemQty(1);
    setNewItemPrice(100);
  };

  const toggleShoppingItem = (id: string) => {
    setShoppingItems(shoppingItems.map(s => s.id === id ? { ...s, checked: !s.checked } : s));
  };

  const deleteShoppingItem = (id: string) => {
    setShoppingItems(shoppingItems.filter(s => s.id !== id));
  };

  const totalBudget = shoppingItems.reduce((acc, curr) => acc + (curr.qty * curr.price), 0);

  // --- 6. Grocery Checklist (common local kitchen items) ---
  const [groceryChecks, setGroceryChecks] = useState<Record<string, boolean>>({
    "Unga ya Simila (Kabeji)": true,
    "Fresh Kericho Milk (1L)": false,
    "Standard White Bread": false,
    "Eggs (Full Tray)": true,
    "Red Nairobi Onions": false,
    "Ripe Plum Tomatoes": false,
    "Ketepa Tea Leaves": false,
    "Brown Cane Sugar (2kg)": false,
  });
  const [customGrocery, setCustomGrocery] = useState("");

  const toggleGrocery = (item: string) => {
    setGroceryChecks({ ...groceryChecks, [item]: !groceryChecks[item] });
  };

  const addCustomGrocery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customGrocery.trim()) return;
    setGroceryChecks({ ...groceryChecks, [customGrocery]: false });
    setCustomGrocery("");
  };

  // --- 7. Weekly Habit Tracker (Mon to Sun) ---
  const [habits, setHabits] = useState<{ id: string; name: string; days: boolean[] }[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("kt_habits");
      return saved ? JSON.parse(saved) : [
        { id: "1", name: "Read books for 30 minutes", days: [true, true, false, true, false, false, false] },
        { id: "2", name: "Morning Cardio Workout", days: [true, false, true, false, true, false, false] },
        { id: "3", name: "Sip 3 liters of water", days: [true, true, true, true, true, false, false] }
      ];
    }
    return [];
  });
  const [newHabitName, setNewHabitName] = useState("");

  useEffect(() => {
    localStorage.setItem("kt_habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;
    setHabits([...habits, { id: Date.now().toString(), name: newHabitName, days: Array(7).fill(false) }]);
    setNewHabitName("");
  };

  const toggleHabitDay = (habitId: string, dayIdx: number) => {
    setHabits(habits.map(h => {
      if (h.id === habitId) {
        const updatedDays = [...h.days];
        updatedDays[dayIdx] = !updatedDays[dayIdx];
        return { ...h, days: updatedDays };
      }
      return h;
    }));
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  // --- 8. Countdown Timer (interactive beep alert) ---
  const [cdMins, setCdMins] = useState(5);
  const [cdSecs, setCdSecs] = useState(0);
  const [cdRunning, setCdRunning] = useState(false);
  const [cdRemaining, setCdRemaining] = useState(300);
  const cdRef = useRef<any>(null);

  const formatTimeStr = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const triggerBeep = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = "sine";
      osc.frequency.value = 880; // High A note
      gain.gain.setValueAtTime(0.5, audioCtx.currentTime);
      osc.start();
      setTimeout(() => osc.stop(), 400);
    } catch (e) {
      console.log("Audio API blocked or unsupported.");
    }
  };

  const startCd = () => {
    if (cdRunning) return;
    setCdRunning(true);
    if (cdRemaining <= 0) {
      setCdRemaining(cdMins * 60 + cdSecs);
    }
  };

  useEffect(() => {
    if (!cdRunning && cdRemaining === (cdMins * 60 + cdSecs)) {
      setCdRemaining(cdMins * 60 + cdSecs);
    }
  }, [cdMins, cdSecs]);

  useEffect(() => {
    if (cdRunning) {
      cdRef.current = setInterval(() => {
        setCdRemaining(prev => {
          if (prev <= 1) {
            clearInterval(cdRef.current);
            setCdRunning(false);
            triggerBeep();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(cdRef.current);
    }
    return () => clearInterval(cdRef.current);
  }, [cdRunning]);

  // --- 9. Pomodoro Timer ---
  const [pomoMode, setPomoMode] = useState<"focus" | "short" | "long">("focus");
  const [pomoRunning, setPomoRunning] = useState(false);
  const [pomoSecs, setPomoSecs] = useState(1500); // 25 mins Focus
  const pomoRef = useRef<any>(null);

  const pomoDurations = { focus: 1500, short: 300, long: 900 };

  const selectPomoMode = (mode: "focus" | "short" | "long") => {
    setPomoMode(mode);
    setPomoRunning(false);
    setPomoSecs(pomoDurations[mode]);
  };

  useEffect(() => {
    if (pomoRunning) {
      pomoRef.current = setInterval(() => {
        setPomoSecs(prev => {
          if (prev <= 1) {
            clearInterval(pomoRef.current);
            setPomoRunning(false);
            triggerBeep();
            // Auto transition or notify
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(pomoRef.current);
    }
    return () => clearInterval(pomoRef.current);
  }, [pomoRunning]);

  // --- 10. Note Pad (Durable with Auto-save) ---
  const [noteTitle, setNoteTitle] = useState("Weekly Focus Core Targets");
  const [noteBody, setNoteBody] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("kt_notepad_body");
      return saved || "- Finalize Kenya PAYE salary spreadsheet calculators.\n- Draft wedding greeting templates for Chama coordinator.\n- Focus on client UI consistency standards.";
    }
    return "";
  });

  const handleNoteChange = (text: string) => {
    setNoteBody(text);
    localStorage.setItem("kt_notepad_body", text);
  };

  const downloadNoteAsTxt = () => {
    const element = document.createElement("a");
    const file = new Blob([`${noteTitle}\n\n${noteBody}`], { type: "text/plain;charset=utf-8" });
    element.href = URL.createObjectURL(file);
    element.download = "kenya_tools_notepad_note.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6 animate-fade-in text-black dark:text-black">
      {/* Header card */}
      <div className="bento-card bg-gradient-to-r from-indigo-500 to-blue-600 p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest bg-black/30 px-2 py-1 rounded">
            Suite: Productivity &amp; Planning
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight mt-1.5">
            Personal &amp; Business Organizers
          </h1>
          <p className="text-xs text-indigo-100 font-bold mt-1 max-w-xl">
            Streamline your daily workflow with fully functional trackers, Pomodoro focus blocks, budgeting helpers, and durable notes blocks.
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center border border-white/10 shadow-inner">
          <CheckSquare className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { id: "todo-list", name: "To-Do Checker" },
          { id: "meeting-reminder", name: "Meeting Planner" },
          { id: "appt-reminder", name: "Appt Planner" },
          { id: "daily-planner", name: "Daily Planner" },
          { id: "shopping-list", name: "Shopping Budget" },
          { id: "grocery-checklist", name: "Grocery Checklist" },
          { id: "habit-tracker", name: "Habit Tracker" },
          { id: "countdown-timer", name: "Countdown Timer" },
          { id: "pomodoro-timer", name: "Pomodoro Focus" },
          { id: "note-pad", name: "Auto-save Notebook" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`p-2.5 rounded-xl border-2 text-[10px] font-black uppercase tracking-tight transition-all text-center ${
              activeTab === tab.id
                ? "bg-indigo-500 border-black text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                : "bg-white border-transparent hover:border-black text-black hover:bg-slate-50"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Split layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Work panel */}
        <div className="md:col-span-7 bento-card p-5 sm:p-6 bg-white space-y-4">
          
          {/* 1. To-Do Checker */}
          {activeTab === "todo-list" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">To-Do Checklist</h2>
              
              <form onSubmit={handleAddTodo} className="flex gap-2 text-xs">
                <input
                  type="text"
                  value={newTodoText}
                  onChange={(e) => setNewTodoText(e.target.value)}
                  placeholder="What is your next focus target?"
                  className="w-full p-2.5 border-2 border-black rounded-xl font-bold"
                />
                <select
                  value={newTodoPriority}
                  onChange={(e) => setNewTodoPriority(e.target.value as any)}
                  className="p-2 border-2 border-black rounded-xl font-black uppercase tracking-tight"
                >
                  <option value="low">Low</option>
                  <option value="medium">Med</option>
                  <option value="high">High</option>
                </select>
                <button
                  type="submit"
                  className="px-4 bg-indigo-500 text-white font-black uppercase border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-indigo-600 rounded-xl"
                >
                  Add
                </button>
              </form>

              {/* Filters */}
              <div className="flex justify-between items-center bg-slate-50 p-2 rounded-xl text-[10px] font-black uppercase">
                <div className="flex space-x-2">
                  {(["all", "active", "completed"] as const).map(f => (
                    <button
                      key={f}
                      onClick={() => setTodoFilter(f)}
                      className={`px-2.5 py-1 rounded-lg border transition-all ${
                        todoFilter === f ? "bg-black text-white border-black" : "bg-white text-gray-500 border-gray-200"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setTodos([])}
                  className="text-red-600 hover:underline"
                >
                  Clear All
                </button>
              </div>

              {/* Todos rendering */}
              <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto pr-1">
                {filteredTodos.map(t => (
                  <div key={t.id} className="py-2.5 flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-2.5">
                      <input
                        type="checkbox"
                        checked={t.completed}
                        onChange={() => toggleTodo(t.id)}
                        className="w-4 h-4 rounded border-gray-300 accent-indigo-500 cursor-pointer"
                      />
                      <span className={`font-bold ${t.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
                        {t.text}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-[8px] font-black uppercase px-1.5 py-0.5 border rounded ${
                        t.priority === "high" ? "bg-red-50 text-red-700 border-red-200" :
                        t.priority === "medium" ? "bg-amber-50 text-amber-700 border-amber-200" :
                        "bg-slate-50 text-slate-700 border-slate-200"
                      }`}>
                        {t.priority}
                      </span>
                      <button
                        onClick={() => deleteTodo(t.id)}
                        className="p-1 text-gray-400 hover:text-red-500 rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                {filteredTodos.length === 0 && (
                  <p className="text-center py-8 text-gray-400 font-bold">No active tasks in this list.</p>
                )}
              </div>
            </div>
          )}

          {/* 2. Meeting Reminder */}
          {activeTab === "meeting-reminder" && (
            <div className="space-y-3.5 text-xs">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Meeting Reminder Planner</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-black uppercase mb-1">Topic / Title</label>
                  <input
                    type="text"
                    value={meetingTopic}
                    onChange={(e) => setMeetingTopic(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase mb-1">Platform Venue</label>
                  <input
                    type="text"
                    value={meetingPlatform}
                    onChange={(e) => setMeetingPlatform(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block font-black uppercase mb-1">Date</label>
                  <input
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold text-center"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase mb-1">Time (EAT)</label>
                  <input
                    type="time"
                    value={meetingTime}
                    onChange={(e) => setMeetingTime(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold text-center"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block font-black uppercase mb-1">Meeting Link</label>
                  <input
                    type="text"
                    value={meetingLink}
                    onChange={(e) => setMeetingLink(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-mono text-[10px]"
                  />
                </div>
              </div>
              <div>
                <label className="block font-black uppercase mb-1">Agenda points (one per line)</label>
                <textarea
                  rows={3}
                  value={meetingAgenda}
                  onChange={(e) => setMeetingAgenda(e.target.value)}
                  className="w-full p-2 border-2 border-black rounded-xl font-bold"
                />
              </div>
            </div>
          )}

          {/* 3. Appointment Reminder */}
          {activeTab === "appt-reminder" && (
            <div className="space-y-3.5 text-xs">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Appointment Confirmation</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-black uppercase mb-1">Client Name</label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase mb-1">Provider Service</label>
                  <input
                    type="text"
                    value={serviceProvider}
                    onChange={(e) => setServiceProvider(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-black uppercase mb-1">Date &amp; Time Start</label>
                  <input
                    type="datetime-local"
                    value={apptStart}
                    onChange={(e) => setApptStart(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase mb-1">Office Room / Location</label>
                  <input
                    type="text"
                    value={apptLocation}
                    onChange={(e) => setApptLocation(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block font-black uppercase mb-1">Important instructions</label>
                <textarea
                  rows={2}
                  value={apptNotes}
                  onChange={(e) => setApptNotes(e.target.value)}
                  className="w-full p-2 border-2 border-black rounded-xl font-bold"
                />
              </div>
            </div>
          )}

          {/* 4. Daily Planner */}
          {activeTab === "daily-planner" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2 flex justify-between items-center">
                <span>Daily Schedule blocks</span>
                <button onClick={clearPlanner} className="text-rose-500 font-bold hover:underline text-[10px] uppercase">
                  Reset Sheet
                </button>
              </h2>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"].map(time => (
                  <div key={time} className="flex gap-3 items-center">
                    <span className="text-[10px] font-black w-12 font-mono text-gray-400">{time} EAT</span>
                    <input
                      type="text"
                      value={plannerSlots[time] || ""}
                      onChange={(e) => handleSlotChange(time, e.target.value)}
                      placeholder="Free slot"
                      className="w-full p-2 border rounded-xl text-xs font-bold bg-slate-50 focus:bg-white focus:border-black"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. Shopping Budget solver */}
          {activeTab === "shopping-list" && (
            <div className="space-y-4 text-xs">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Shopping Budget Checklist</h2>
              <form onSubmit={addShoppingItem} className="grid grid-cols-12 gap-2">
                <div className="col-span-6">
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="Item name"
                    className="w-full p-2 border-2 border-black rounded-xl font-bold"
                  />
                </div>
                <div className="col-span-2">
                  <input
                    type="number"
                    min="1"
                    value={newItemQty}
                    onChange={(e) => setNewItemQty(Number(e.target.value))}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold text-center"
                    placeholder="Qty"
                  />
                </div>
                <div className="col-span-2">
                  <input
                    type="number"
                    min="1"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(Number(e.target.value))}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold text-center"
                    placeholder="KES"
                  />
                </div>
                <button
                  type="submit"
                  className="col-span-2 bg-indigo-500 hover:bg-indigo-600 text-white border-2 border-black font-black uppercase text-[10px] rounded-xl flex items-center justify-center shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                >
                  Add
                </button>
              </form>

              <div className="divide-y divide-gray-100 max-h-56 overflow-y-auto">
                {shoppingItems.map(item => (
                  <div key={item.id} className="py-2 flex justify-between items-center">
                    <div className="flex items-center space-x-2.5">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => toggleShoppingItem(item.id)}
                        className="w-4 h-4 rounded border-gray-300 accent-indigo-500 cursor-pointer"
                      />
                      <span className={`font-bold ${item.checked ? "line-through text-gray-400" : "text-gray-800"}`}>
                        {item.name} <span className="text-[10px] text-gray-400">({item.qty}x)</span>
                      </span>
                    </div>
                    <div className="flex items-center space-x-3 font-mono">
                      <span className="font-bold">KES {item.qty * item.price}</span>
                      <button onClick={() => deleteShoppingItem(item.id)} className="text-gray-300 hover:text-red-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. Grocery checklist */}
          {activeTab === "grocery-checklist" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Nairobi Home Grocery Sheet</h2>
              <form onSubmit={addCustomGrocery} className="flex gap-2 text-xs">
                <input
                  type="text"
                  value={customGrocery}
                  onChange={(e) => setCustomGrocery(e.target.value)}
                  placeholder="Add custom pantry/fridge item..."
                  className="w-full p-2 border-2 border-black rounded-xl font-bold"
                />
                <button type="submit" className="px-4 py-2 border-2 border-black bg-indigo-500 text-white rounded-xl font-black uppercase">
                  Add
                </button>
              </form>

              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.keys(groceryChecks).map(item => (
                  <label key={item} className="flex items-center space-x-2 bg-slate-50 p-2.5 border rounded-xl cursor-pointer hover:bg-slate-100">
                    <input
                      type="checkbox"
                      checked={groceryChecks[item]}
                      onChange={() => toggleGrocery(item)}
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                    />
                    <span className={`font-bold ${groceryChecks[item] ? "line-through text-gray-400" : "text-gray-800"}`}>{item}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* 7. Weekly Habit Tracker */}
          {activeTab === "habit-tracker" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Weekly Habit Streak Board</h2>
              
              <form onSubmit={addHabit} className="flex gap-2 text-xs">
                <input
                  type="text"
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  placeholder="Habit to cultivate (e.g. Meditate, Read, Code)..."
                  className="w-full p-2.5 border-2 border-black rounded-xl font-bold"
                />
                <button type="submit" className="px-4 py-2.5 border-2 border-black bg-indigo-500 text-white rounded-xl font-black uppercase text-[10px]">
                  Add Habit
                </button>
              </form>

              <div className="space-y-3.5 max-h-56 overflow-y-auto pr-1">
                {habits.map(h => {
                  const checkCount = h.days.filter(Boolean).length;
                  const scorePct = Math.round((checkCount / 7) * 100);
                  return (
                    <div key={h.id} className="p-3 bg-slate-50 border rounded-xl text-xs font-bold space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-black text-gray-800">{h.name}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-[10px] font-black text-teal-600">{scorePct}% completed</span>
                          <button onClick={() => deleteHabit(h.id)} className="text-gray-300 hover:text-red-500">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-7 gap-1">
                        {["M", "T", "W", "T", "F", "S", "S"].map((day, dIdx) => (
                          <button
                            key={dIdx}
                            onClick={() => toggleHabitDay(h.id, dIdx)}
                            className={`p-1.5 rounded-lg border text-center font-black uppercase text-[9px] transition-all ${
                              h.days[dIdx] 
                                ? "bg-indigo-500 text-white border-black" 
                                : "bg-white text-gray-400 border-gray-200"
                            }`}
                          >
                            <span>{day}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 8. Countdown Timer */}
          {activeTab === "countdown-timer" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Interactive Sound Timer</h2>
              <div className="grid grid-cols-2 gap-4 text-xs font-bold">
                <div>
                  <label className="block text-gray-400 uppercase mb-1">Minutes Slider ({cdMins}m)</label>
                  <input
                    type="range"
                    min="0"
                    max="60"
                    value={cdMins}
                    onChange={(e) => setCdMins(Number(e.target.value))}
                    disabled={cdRunning}
                    className="w-full accent-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 uppercase mb-1">Seconds ({cdSecs}s)</label>
                  <input
                    type="range"
                    min="0"
                    max="59"
                    value={cdSecs}
                    onChange={(e) => setCdSecs(Number(e.target.value))}
                    disabled={cdRunning}
                    className="w-full accent-indigo-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 9. Pomodoro Timer */}
          {activeTab === "pomodoro-timer" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Pomodoro focus cycles</h2>
              <div className="flex gap-2 text-xs font-black uppercase">
                {[
                  { id: "focus", name: "Focus (25m)" },
                  { id: "short", name: "Short Break (5m)" },
                  { id: "long", name: "Long Break (15m)" }
                ].map(b => (
                  <button
                    key={b.id}
                    onClick={() => selectPomoMode(b.id as any)}
                    className={`w-full py-1.5 border-2 rounded-xl transition-all ${
                      pomoMode === b.id 
                        ? "bg-indigo-50 border-indigo-500 text-indigo-700 font-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]" 
                        : "bg-white border-gray-200 text-gray-500"
                    }`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
              <p className="text-[10px] font-bold text-gray-400 leading-normal text-center">
                Scientific breaks schedule (25m study/work followed by 5m refreshment) prevents cumulative cognitive exhaustion.
              </p>
            </div>
          )}

          {/* 10. Note Pad */}
          {activeTab === "note-pad" && (
            <div className="space-y-3.5">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2 flex justify-between items-center">
                <span>Durable scratchpad</span>
                <span className="text-[9px] font-black uppercase tracking-wider text-green-600 bg-green-50 px-2 border rounded">
                  Auto-saved in memory
                </span>
              </h2>
              <div>
                <input
                  type="text"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-xl text-xs font-black text-center"
                  placeholder="Note Title..."
                />
              </div>
              <div>
                <textarea
                  rows={6}
                  value={noteBody}
                  onChange={(e) => handleNoteChange(e.target.value)}
                  className="w-full p-2.5 border-2 border-black rounded-xl text-xs font-bold leading-normal font-mono"
                  placeholder="Draft your thoughts here..."
                />
              </div>
            </div>
          )}

        </div>

        {/* Output Area */}
        <div className="md:col-span-5 space-y-4">
          <div className="bento-card p-5 bg-slate-50 border border-slate-200 space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Planner Action Board</h3>

            {/* To-Do List Output stats */}
            {activeTab === "todo-list" && (
              <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center py-6">
                <span className="block text-[9px] text-gray-400 font-black uppercase">Goal Metrics</span>
                <p className="text-2xl font-black text-indigo-600 mt-1">Checklist Performance</p>
                <div className="grid grid-cols-2 gap-3 text-xs mt-4">
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <span className="block text-[8px] text-gray-400 font-bold uppercase">Open Items</span>
                    <span className="text-base font-black text-amber-600">{todos.filter(t => !t.completed).length}</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <span className="block text-[8px] text-gray-400 font-bold uppercase">Completed</span>
                    <span className="text-base font-black text-green-600">{todos.filter(t => t.completed).length}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Meeting reminder Output preview */}
            {activeTab === "meeting-reminder" && (
              <div className="space-y-3">
                <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">WhatsApp/Slack Text Copy</span>
                  <textarea
                    readOnly
                    rows={6}
                    value={getMeetingReminderText()}
                    className="w-full p-1 bg-slate-50 border-0 text-[10px] font-mono leading-relaxed rounded text-gray-600 font-bold"
                  />
                </div>
                <button
                  onClick={() => copyToClipboard(getMeetingReminderText(), "meet-copy")}
                  className="w-full bento-btn bg-indigo-500 text-white hover:bg-indigo-600 py-2.5 text-xs font-black uppercase"
                >
                  {copiedId === "meet-copy" ? "Copied! ✓" : "Copy Reminder Invite"}
                </button>
              </div>
            )}

            {/* Appointment reminder Output preview */}
            {activeTab === "appt-reminder" && (
              <div className="space-y-3">
                <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Appointment Text Copy</span>
                  <textarea
                    readOnly
                    rows={6}
                    value={getApptReminderText()}
                    className="w-full p-1 bg-slate-50 border-0 text-[10px] font-mono leading-relaxed rounded text-gray-600 font-bold"
                  />
                </div>
                <button
                  onClick={() => copyToClipboard(getApptReminderText(), "appt-copy")}
                  className="w-full bento-btn bg-indigo-500 text-white hover:bg-indigo-600 py-2.5 text-xs font-black uppercase"
                >
                  {copiedId === "appt-copy" ? "Copied! ✓" : "Copy Confirmation SMS"}
                </button>
              </div>
            )}

            {/* Daily Planner Output */}
            {activeTab === "daily-planner" && (
              <div className="space-y-3">
                <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-0.5">Assigned Timeline Slots</span>
                  <p className="text-xl font-black text-indigo-600">
                    {Object.keys(plannerSlots).length} Slots Filled
                  </p>
                </div>
                <button
                  onClick={() => {
                    let textStr = `📅 MY DAILY PLANNER SCHEDULE 📅\n\n`;
                    Object.keys(plannerSlots).sort().forEach(t => {
                      if (plannerSlots[t]) textStr += `${t} EAT: ${plannerSlots[t]}\n`;
                    });
                    copyToClipboard(textStr, "planner-copy");
                  }}
                  className="w-full bento-btn bg-indigo-500 text-white hover:bg-indigo-600 py-2 text-xs uppercase font-black"
                >
                  {copiedId === "planner-copy" ? "Timeline Copied! ✓" : "Copy Planner text"}
                </button>
              </div>
            )}

            {/* Shopping budget calculator Output */}
            {activeTab === "shopping-list" && (
              <div className="space-y-3">
                <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                  <span className="block text-[9px] text-gray-400 font-black uppercase">Aggregated Budget Sum</span>
                  <p className="text-2xl font-black text-indigo-600 mt-1">KES {totalBudget}</p>
                  <p className="text-[10px] text-gray-400 font-bold mt-1">Items Checked: {shoppingItems.filter(s => s.checked).length} / {shoppingItems.length}</p>
                </div>

                <button
                  onClick={() => {
                    let listStr = `🛒 MY SHOPPING BUDGET LIST 🛒\n\n`;
                    shoppingItems.forEach(s => {
                      listStr += `[${s.checked ? "x" : " "}] ${s.name} (Qty: ${s.qty}) - KES ${s.qty * s.price}\n`;
                    });
                    listStr += `\n💰 TOTAL EXPECTED: KES ${totalBudget}`;
                    copyToClipboard(listStr, "shop-copy");
                  }}
                  className="w-full bento-btn bg-indigo-500 text-white hover:bg-indigo-600 py-2 text-xs font-black uppercase"
                >
                  {copiedId === "shop-copy" ? "Shopping List Copied! ✓" : "Copy formatted budget list"}
                </button>
              </div>
            )}

            {/* Grocery Checklist Output */}
            {activeTab === "grocery-checklist" && (
              <div className="space-y-3">
                <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                  <span className="block text-[9px] text-gray-400 font-black uppercase">Checked Groceries</span>
                  <p className="text-xl font-black text-indigo-600 mt-1">
                    {Object.values(groceryChecks).filter(Boolean).length} / {Object.keys(groceryChecks).length} Bought
                  </p>
                </div>
                <button
                  onClick={() => {
                    let groceryStr = `🥦 MY KITCHEN GROCERY BASKET 🥦\n\n`;
                    Object.keys(groceryChecks).forEach(item => {
                      groceryStr += `[${groceryChecks[item] ? "✓" : " "}] ${item}\n`;
                    });
                    copyToClipboard(groceryStr, "grocery-copy");
                  }}
                  className="w-full bento-btn bg-indigo-500 text-white hover:bg-indigo-600 py-2 text-xs font-black uppercase"
                >
                  {copiedId === "grocery-copy" ? "Copied Grocery Checksheet! ✓" : "Copy Grocery checklist"}
                </button>
              </div>
            )}

            {/* Habit Tracker Output */}
            {activeTab === "habit-tracker" && (
              <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center py-6">
                <span className="block text-[9px] text-gray-400 font-black uppercase">Streak Statistics</span>
                <p className="text-xl font-black text-indigo-600">Consistent Progress</p>
                <p className="text-[10px] text-gray-500 font-bold mt-2 max-w-xs mx-auto leading-normal">
                  Mark daily checklist grids on the left. The dynamic indicator will calculate your weekly consistency scoring percentage.
                </p>
              </div>
            )}

            {/* Countdown Timer Output */}
            {activeTab === "countdown-timer" && (
              <div className="space-y-3">
                <div className="bg-white p-6 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Remaining Time</span>
                  <p className="text-4xl font-mono font-black text-indigo-600">
                    {formatTimeStr(cdRemaining)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={startCd}
                    disabled={cdRunning}
                    className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-black text-xs uppercase border-2 border-black rounded-xl"
                  >
                    Start
                  </button>
                  <button
                    onClick={() => setCdRunning(false)}
                    className="w-full py-2 bg-slate-200 hover:bg-slate-300 text-gray-700 font-black text-xs uppercase border-2 border-black rounded-xl"
                  >
                    Pause
                  </button>
                  <button
                    onClick={() => {
                      setCdRunning(false);
                      setCdRemaining(cdMins * 60 + cdSecs);
                    }}
                    className="p-2 border-2 border-black hover:bg-gray-100 rounded-xl"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Pomodoro Timer Output */}
            {activeTab === "pomodoro-timer" && (
              <div className="space-y-3">
                <div className="bg-white p-6 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">
                    {pomoMode === "focus" ? "FOCUS BLOCK" : pomoMode === "short" ? "SHORT BREAK" : "LONG BREAK"}
                  </span>
                  <p className="text-4xl font-mono font-black text-indigo-600">
                    {formatTimeStr(pomoSecs)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPomoRunning(!pomoRunning)}
                    className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-black text-xs uppercase border-2 border-black rounded-xl"
                  >
                    {pomoRunning ? "Pause" : "Start"}
                  </button>
                  <button
                    onClick={() => {
                      setPomoRunning(false);
                      setPomoSecs(pomoDurations[pomoMode]);
                    }}
                    className="p-2 border-2 border-black hover:bg-gray-100 rounded-xl"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Note Pad Output */}
            {activeTab === "note-pad" && (
              <div className="flex gap-2">
                <button
                  onClick={() => copyToClipboard(`${noteTitle}\n\n${noteBody}`, "note-pad-copy")}
                  className="w-full bento-btn bg-white border-2 border-black text-black hover:bg-gray-50 py-2.5 text-xs font-black uppercase"
                >
                  {copiedId === "note-pad-copy" ? "Copied! ✓" : "Copy note"}
                </button>
                <button
                  onClick={downloadNoteAsTxt}
                  className="w-full bento-btn bg-indigo-500 text-white hover:bg-indigo-600 py-2.5 text-xs font-black uppercase flex items-center justify-center space-x-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .txt</span>
                </button>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
