import React, { useState, useEffect, useRef } from "react";
import { Calendar, Clock, Timer, Hourglass, RefreshCw } from "lucide-react";

interface DateTimeToolsProps {
  toolId: string;
}

export const DateTimeTools: React.FC<DateTimeToolsProps> = ({ toolId }) => {
  const [activeDateTab, setActiveDateTab] = useState<"age-diff" | "duration-tz" | "timer-stopwatch" | "calendar">("age-diff");

  // Age Calculator state
  const [birthDate, setBirthDate] = useState("1995-07-21");
  const [ageYears, setAgeYears] = useState(0);
  const [ageMonths, setAgeMonths] = useState(0);
  const [ageDays, setAgeDays] = useState(0);
  const [nextBirthdayDays, setNextBirthdayDays] = useState(0);

  // Date Difference state
  const [startDate, setStartDate] = useState("2026-07-01");
  const [endDate, setEndDate] = useState("2026-12-31");

  // Time Duration state
  const [startTime, setStartTime] = useState("08:30");
  const [endTime, setEndTime] = useState("17:15");

  // Time Zone converter state
  const [selectedTimeZone, setSelectedTimeZone] = useState("UTC");

  // Leap Year state
  const [checkYear, setCheckYear] = useState(new Date().getFullYear());

  // Week Number state
  const [weekDate, setWeekDate] = useState(new Date().toISOString().substring(0, 10));

  // Countdown state
  const [timerMins, setTimerMins] = useState(5);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerId = useRef<any>(null);

  // Stopwatch state
  const [swTime, setSwTime] = useState(0);
  const [swRunning, setSwRunning] = useState(false);
  const [swLaps, setSwLaps] = useState<number[]>([]);
  const swRef = useRef<any>(null);

  // Calendar state
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [calYear, setCalYear] = useState(new Date().getFullYear());

  // Kenya Holidays list
  const kenyaHolidays: Record<string, string> = {
    "1-1": "New Year's Day 🎉",
    "5-1": "Labour Day 💪",
    "6-1": "Madaraka Day 🇰🇪",
    "10-20": "Mashujaa Day 🎖️",
    "12-12": "Jamhuri Day 🤝",
    "12-25": "Christmas Day 🎄",
    "12-26": "Utamaduni Day 🥳"
  };

  // Age calculation logic
  const calculateAge = () => {
    if (!birthDate) return;
    const birth = new Date(birthDate);
    const today = new Date();

    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAgeYears(years);
    setAgeMonths(months);
    setAgeDays(days);

    // Next Birthday countdown
    const nextBday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (today > nextBday) {
      nextBday.setFullYear(today.getFullYear() + 1);
    }
    const diffTime = Math.abs(nextBday.getTime() - today.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setNextBirthdayDays(diffDays === 365 || diffDays === 366 ? 0 : diffDays);
  };

  useEffect(() => {
    calculateAge();
  }, [birthDate]);

  // Date Difference Calculation
  const calculateDateDiff = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const weeks = Math.floor(totalDays / 7);
    const remainingDays = totalDays % 7;
    return {
      days: totalDays,
      weeksStr: `${weeks} weeks & ${remainingDays} days`
    };
  };

  const dateDiff = calculateDateDiff();

  // Leap Year check
  const isLeapYear = (y: number) => {
    return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  };

  // Week number calculation (ISO 8601)
  const getISOWeek = (dateStr: string) => {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return 1;
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + 4 - (d.getDay() || 7));
    const yearStart = new Date(d.getFullYear(), 0, 1);
    const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
    return weekNo;
  };

  // Time Duration Calculation
  const calculateTimeDuration = () => {
    const [sH, sM] = startTime.split(":").map(Number);
    const [eH, eM] = endTime.split(":").map(Number);
    let startMins = sH * 60 + sM;
    let endMins = eH * 60 + eM;
    if (endMins < startMins) {
      endMins += 24 * 60; // Next day fallback
    }
    const diff = endMins - startMins;
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    return `${hours} hours & ${mins} minutes`;
  };

  // Time Zone converter
  const getConvertedTimeZoneTime = () => {
    const d = new Date();
    const options: Intl.DateTimeFormatOptions = {
      timeZone: selectedTimeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    };
    return new Intl.DateTimeFormat("en-US", options).format(d);
  };

  const [tzTime, setTzTime] = useState("");
  useEffect(() => {
    const tInterval = setInterval(() => {
      setTzTime(getConvertedTimeZoneTime());
    }, 1000);
    return () => clearInterval(tInterval);
  }, [selectedTimeZone]);

  // Countdown timer effect
  useEffect(() => {
    if (timerRunning) {
      timerId.current = setInterval(() => {
        if (timerSeconds === 0) {
          if (timerMins === 0) {
            setTimerRunning(false);
            clearInterval(timerId.current);
          } else {
            setTimerMins(prev => prev - 1);
            setTimerSeconds(59);
          }
        } else {
          setTimerSeconds(prev => prev - 1);
        }
      }, 1000);
    } else {
      clearInterval(timerId.current);
    }
    return () => clearInterval(timerId.current);
  }, [timerRunning, timerSeconds, timerMins]);

  // Stopwatch effect
  useEffect(() => {
    if (swRunning) {
      swRef.current = setInterval(() => {
        setSwTime(prev => prev + 10);
      }, 10);
    } else {
      clearInterval(swRef.current);
    }
    return () => clearInterval(swRef.current);
  }, [swRunning]);

  const formatStopwatch = (time: number) => {
    const min = Math.floor(time / 60000).toString().padStart(2, "0");
    const sec = Math.floor((time % 60000) / 1000).toString().padStart(2, "0");
    const ms = Math.floor((time % 1000) / 10).toString().padStart(2, "0");
    return `${min}:${sec}.${ms}`;
  };

  // Calendar grid builder
  const buildCalendarGrid = () => {
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const totalDays = new Date(calYear, calMonth + 1, 0).getDate();
    const prevMonthDays = new Date(calYear, calMonth, 0).getDate();

    const cells = [];
    // Prev month padding
    for (let i = firstDay - 1; i >= 0; i--) {
      cells.push({ day: prevMonthDays - i, current: false });
    }
    // Current month days
    for (let d = 1; d <= totalDays; d++) {
      cells.push({ day: d, current: true });
    }
    // Next month padding to fill grid
    const remaining = 42 - cells.length;
    for (let d = 1; d <= remaining; d++) {
      cells.push({ day: d, current: false });
    }
    return cells;
  };

  const calDays = buildCalendarGrid();
  const monthsList = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  return (
    <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-violet-50 text-violet-600 rounded-xl">
          <Calendar className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Date, Time & Calendar Hub</h2>
          <p className="text-sm text-gray-500">Solve time durations, leap years, timezone offsets, stopwatches, and highlight local Kenya holiday calendars.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-gray-100 scrollbar-thin">
        {[
          { id: "age-diff", label: "Age & Date Differencer" },
          { id: "duration-tz", label: "Time Zone & Duration" },
          { id: "timer-stopwatch", label: "Timers & Stopwatch" },
          { id: "calendar", label: "Kenyan Calendar Grid" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveDateTab(tab.id as any)}
            className={`px-4 py-2 text-xs font-bold rounded-lg whitespace-nowrap transition-all ${
              activeDateTab === tab.id
                ? "bg-violet-600 text-white shadow-sm"
                : "bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Dynamic Inputs Panel */}
        <div className="p-5 bg-gray-50 border border-gray-100 rounded-2xl space-y-5">
          {activeDateTab === "age-diff" && (
            <>
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-3 flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-violet-500" />
                  <span>Age Calculator</span>
                </h3>
                <label className="block text-[10px] text-gray-400 font-bold mb-1">Enter Date of Birth:</label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full p-2.5 bg-white border rounded-xl text-sm font-bold text-gray-700"
                />
              </div>

              <hr className="border-gray-200" />

              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-3">Days Between Dates</h3>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Start Date:</label>
                    <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-2 bg-white rounded-lg border font-bold" />
                  </div>
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">End Date:</label>
                    <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full p-2 bg-white rounded-lg border font-bold" />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeDateTab === "duration-tz" && (
            <>
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-3">Time Zone Converter</h3>
                <label className="block text-[10px] text-gray-400 font-bold mb-1">Select Target Timezone:</label>
                <select
                  value={selectedTimeZone}
                  onChange={(e) => setSelectedTimeZone(e.target.value)}
                  className="w-full p-2.5 bg-white border rounded-xl text-sm font-bold"
                >
                  <option value="UTC">UTC (Coordinated Universal Time)</option>
                  <option value="America/New_York">EST/EDT (New York)</option>
                  <option value="America/Los_Angeles">PST/PDT (California)</option>
                  <option value="Europe/London">GMT/BST (London)</option>
                  <option value="Asia/Kolkata">IST (India Standard Time)</option>
                  <option value="Africa/Nairobi">EAT (Nairobi, Kenya)</option>
                </select>
                <span className="block text-[10px] text-gray-400 mt-1 font-medium">Local time in Nairobi, Kenya is EAT (UTC+3).</span>
              </div>

              <hr className="border-gray-200" />

              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-3">Time Duration Calculator</h3>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Start Time:</label>
                    <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} className="w-full p-2 bg-white rounded-lg border font-bold" />
                  </div>
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">End Time:</label>
                    <input type="time" value={endTime} onChange={e => setEndTime(e.target.value)} className="w-full p-2 bg-white rounded-lg border font-bold" />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeDateTab === "timer-stopwatch" && (
            <>
              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center space-x-2">
                  <Hourglass className="w-4 h-4 text-violet-500" />
                  <span>Countdown Timer</span>
                </h3>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={0}
                    value={timerMins}
                    onChange={(e) => setTimerMins(Number(e.target.value))}
                    placeholder="Mins"
                    className="w-20 p-2 bg-white rounded-xl border text-center font-bold text-lg"
                  />
                  <input
                    type="number"
                    min={0}
                    max={59}
                    value={timerSeconds}
                    onChange={(e) => setTimerSeconds(Number(e.target.value))}
                    placeholder="Secs"
                    className="w-20 p-2 bg-white rounded-xl border text-center font-bold text-lg"
                  />
                  <button
                    onClick={() => setTimerRunning(!timerRunning)}
                    className={`px-4 py-2 text-xs font-bold rounded-xl text-white ${timerRunning ? 'bg-rose-500 hover:bg-rose-600' : 'bg-emerald-600 hover:bg-emerald-700'}`}
                  >
                    {timerRunning ? "Stop" : "Start"}
                  </button>
                </div>
              </div>

              <hr className="border-gray-200" />

              <div>
                <h3 className="text-sm font-bold text-gray-800 mb-2 flex items-center space-x-2">
                  <Timer className="w-4 h-4 text-violet-500" />
                  <span>Stopwatch</span>
                </h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSwRunning(!swRunning)}
                    className="px-4 py-2 bg-violet-600 text-white font-bold text-xs rounded-xl"
                  >
                    {swRunning ? "Pause" : "Start"}
                  </button>
                  <button
                    onClick={() => {
                      if (swRunning) setSwLaps([...swLaps, swTime]);
                    }}
                    className="px-4 py-2 bg-gray-200 text-gray-700 font-bold text-xs rounded-xl"
                  >
                    Lap Split
                  </button>
                  <button
                    onClick={() => {
                      setSwRunning(false);
                      setSwTime(0);
                      setSwLaps([]);
                    }}
                    className="px-4 py-2 bg-rose-50 text-rose-600 font-bold text-xs rounded-xl"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </>
          )}

          {activeDateTab === "calendar" && (
            <>
              <h3 className="text-sm font-bold text-gray-800 flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-violet-500" />
                <span>Select Calendar Month & Year</span>
              </h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Month:</label>
                  <select
                    value={calMonth}
                    onChange={(e) => setCalMonth(Number(e.target.value))}
                    className="w-full p-2 bg-white rounded-lg border font-bold text-gray-700"
                  >
                    {monthsList.map((m, i) => (
                      <option key={i} value={i}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Year:</label>
                  <input
                    type="number"
                    value={calYear}
                    onChange={(e) => setCalYear(Number(e.target.value))}
                    className="w-full p-2 bg-white rounded-lg border font-bold text-gray-700 text-center"
                  />
                </div>
              </div>

              <hr className="border-gray-200" />

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="block text-gray-400 font-bold mb-1">Check Leap Year:</label>
                  <input
                    type="number"
                    value={checkYear}
                    onChange={(e) => setCheckYear(Number(e.target.value))}
                    className="w-full p-2 bg-white rounded-lg border text-center font-bold"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 font-bold mb-1">ISO Week Number:</label>
                  <input
                    type="date"
                    value={weekDate}
                    onChange={(e) => setWeekDate(e.target.value)}
                    className="w-full p-2 bg-white rounded-lg border font-bold"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Outputs Panel */}
        <div className="p-5 bg-violet-50/50 border border-violet-100 rounded-2xl h-full flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-violet-800 uppercase tracking-wider">Time Calculation Results:</h3>

            {activeDateTab === "age-diff" && (
              <div className="space-y-3.5">
                <div className="bg-white p-4 rounded-xl border border-violet-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Exact Calculated Age</span>
                  <span className="text-xl font-extrabold text-violet-700">
                    {ageYears} Years, {ageMonths} Months, and {ageDays} Days
                  </span>
                </div>
                {nextBirthdayDays > 0 && (
                  <div className="bg-white p-4 rounded-xl border border-violet-100">
                    <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Countdown to next birthday</span>
                    <span className="text-base font-extrabold text-emerald-600">
                      {nextBirthdayDays} Days Remaining
                    </span>
                  </div>
                )}
                <div className="bg-white p-4 rounded-xl border border-violet-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Date Difference Span</span>
                  <p className="text-sm font-bold text-gray-800">Total days: {dateDiff.days} Days</p>
                  <p className="text-xs font-semibold text-gray-400">{dateDiff.weeksStr}</p>
                </div>
              </div>
            )}

            {activeDateTab === "duration-tz" && (
              <div className="space-y-3.5">
                <div className="bg-white p-4 rounded-xl border border-violet-100 text-center">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Active Time in {selectedTimeZone}</span>
                  <span className="text-2xl font-extrabold text-violet-700 tracking-wider">
                    {tzTime || "Loading..."}
                  </span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-violet-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Calculated Duration span</span>
                  <span className="text-lg font-bold text-gray-800">
                    {calculateTimeDuration()}
                  </span>
                </div>
              </div>
            )}

            {activeDateTab === "timer-stopwatch" && (
              <div className="space-y-3.5">
                <div className="bg-white p-5 rounded-xl border border-violet-100 text-center shadow-sm">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-2">Timer Countdown</span>
                  <span className="text-4xl font-mono font-extrabold text-violet-700 tracking-widest">
                    {timerMins.toString().padStart(2, "0")}:{timerSeconds.toString().padStart(2, "0")}
                  </span>
                </div>

                <div className="bg-white p-4 rounded-xl border border-violet-100 text-center">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-2">Stopwatch Time</span>
                  <span className="text-2xl font-mono font-extrabold text-gray-800">
                    {formatStopwatch(swTime)}
                  </span>
                </div>

                {swLaps.length > 0 && (
                  <div className="bg-white p-3 rounded-xl border border-violet-100 max-h-36 overflow-y-auto text-xs font-mono">
                    <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1.5 font-sans">Lap Times:</span>
                    {swLaps.map((lap, i) => (
                      <div key={i} className="flex justify-between border-b border-gray-50 py-1">
                        <span>Lap {i + 1}:</span>
                        <span className="font-bold text-violet-600">{formatStopwatch(lap)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeDateTab === "calendar" && (
              <div className="space-y-3">
                <div className="bg-white p-3.5 rounded-xl border border-violet-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Leap Year Check ({checkYear})</span>
                  <span className={`text-sm font-bold uppercase ${isLeapYear(checkYear) ? 'text-emerald-600' : 'text-gray-500'}`}>
                    {isLeapYear(checkYear) ? "✅ Yes, It is a Leap Year!" : "❌ No, Standard Year"}
                  </span>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-violet-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">ISO 8601 Week Number</span>
                  <span className="text-sm font-bold text-violet-700">
                    Week {getISOWeek(weekDate)} of {new Date(weekDate).getFullYear()}
                  </span>
                </div>

                {/* Calendar Rendering */}
                <div className="bg-white p-4 rounded-xl border border-violet-100 text-center">
                  <span className="text-xs font-bold text-gray-700 block mb-2">{monthsList[calMonth]} {calYear}</span>
                  <div className="grid grid-cols-7 gap-1 text-[10px] font-bold text-gray-400 mb-1.5 uppercase">
                    <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                  </div>
                  <div className="grid grid-cols-7 gap-1">
                    {calDays.map((cell, idx) => {
                      const holKey = `${calMonth + 1}-${cell.day}`;
                      const isHoliday = cell.current && kenyaHolidays[holKey];
                      return (
                        <div
                          key={idx}
                          title={isHoliday ? kenyaHolidays[holKey] : undefined}
                          className={`p-1 text-[11px] rounded transition-all flex flex-col items-center relative ${
                            !cell.current
                              ? "text-gray-300"
                              : isHoliday
                              ? "bg-rose-50 text-rose-600 font-bold border border-rose-100"
                              : "text-gray-700 hover:bg-violet-50 hover:text-violet-600 cursor-pointer"
                          }`}
                        >
                          <span>{cell.day}</span>
                          {isHoliday && <span className="absolute bottom-0 w-1 h-1 bg-rose-500 rounded-full" />}
                        </div>
                      );
                    })}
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
