import React, { useState, useEffect } from "react";
import { 
  Copy, Check, Phone, Search, FileText, Calendar, Clock, 
  RefreshCw, Trash2, Download, AlertCircle, Wrench, ChevronRight 
} from "lucide-react";

interface UtilityToolsProps {
  toolId: string;
}

export const UtilityTools: React.FC<UtilityToolsProps> = ({ toolId }) => {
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

  // --- 1. International Phone Formatter ---
  const [rawPhone, setRawPhone] = useState("0712345678");
  const [intlPrefix, setIntlPrefix] = useState("+254");
  const [formattedPhone, setFormattedPhone] = useState("");

  const formatPhoneNumber = (num: string, prefix: string) => {
    let clean = num.replace(/\D/g, "");
    if (clean.startsWith("0")) {
      clean = clean.substring(1);
    } else if (clean.startsWith("254") && prefix === "+254") {
      clean = clean.substring(3);
    }
    
    const plain = prefix + clean;
    const readable = `${prefix} ${clean.slice(0, 3)} ${clean.slice(3, 6)} ${clean.slice(6)}`;
    const whatsapp = `https://wa.me/${prefix.replace("+", "")}${clean}`;
    
    return { plain, readable, whatsapp };
  };

  const phoneFormats = formatPhoneNumber(rawPhone, intlPrefix);

  // --- 2. Country Code Finder ---
  const [countrySearch, setCountrySearch] = useState("");
  const countries = [
    { name: "Kenya", code: "+254", flag: "🇰🇪", currency: "KES" },
    { name: "Uganda", code: "+256", flag: "🇺🇬", currency: "UGX" },
    { name: "Tanzania", code: "+255", flag: "🇹🇿", currency: "TZS" },
    { name: "Rwanda", code: "+250", flag: "🇷🇼", currency: "RWF" },
    { name: "Burundi", code: "+257", flag: "🇧🇮", currency: "BIF" },
    { name: "South Sudan", code: "+211", flag: "🇸🇸", currency: "SSP" },
    { name: "United Kingdom", code: "+44", flag: "🇬🇧", currency: "GBP" },
    { name: "United States", code: "+1", flag: "🇺🇸", currency: "USD" },
    { name: "India", code: "+91", flag: "🇮🇳", currency: "INR" },
    { name: "South Africa", code: "+27", flag: "🇿🇦", currency: "ZAR" },
    { name: "Nigeria", code: "+234", flag: "🇳🇬", currency: "NGN" },
    { name: "Ethiopia", code: "+251", flag: "🇪🇹", currency: "ETB" },
    { name: "Somalia", code: "+252", flag: "🇸🇴", currency: "SOS" },
    { name: "Germany", code: "+49", flag: "🇩🇪", currency: "EUR" },
    { name: "Canada", code: "+1", flag: "🇨🇦", currency: "CAD" },
    { name: "Australia", code: "+61", flag: "🇦🇺", currency: "AUD" },
    { name: "China", code: "+86", flag: "🇨🇳", currency: "CNY" },
    { name: "UAE", code: "+971", flag: "🇦🇪", currency: "AED" },
  ];

  const filteredCountries = countries.filter(
    c => c.name.toLowerCase().includes(countrySearch.toLowerCase()) || c.code.includes(countrySearch)
  );

  // --- 3. Phone Number Validator ---
  const [validatePhone, setValidatePhone] = useState("0722000000");
  const [validationResult, setValidationResult] = useState<any>(null);

  const handleValidatePhone = () => {
    let clean = validatePhone.replace(/\D/g, "");
    if (clean.startsWith("254")) {
      clean = "0" + clean.substring(3);
    }
    
    if (clean.length !== 10) {
      setValidationResult({
        valid: false,
        carrier: "Unknown",
        error: "Kenyan mobile numbers must be exactly 10 digits (e.g. 07xxxxxxxx or 01xxxxxxxx)."
      });
      return;
    }

    const prefix2 = clean.slice(0, 3); // e.g. 072
    const prefix3 = clean.slice(0, 4); // e.g. 0110

    let carrier = "Unknown Carrier";
    let color = "bg-gray-100 text-gray-800";

    const safaricomPrefixes = [
      "070", "071", "072", "074", "079", "0757", "0758", "0759", "0768", "0769",
      "0110", "0111", "0112", "0113", "0114", "0115", "0120"
    ];
    const airtelPrefixes = [
      "073", "075", "078", "0100", "0101", "0102", "0103", "0104", "0105", "0106"
    ];
    const telkomPrefixes = [
      "077"
    ];
    const equitelPrefixes = [
      "0763", "0764", "0765", "0766"
    ];

    const isSafaricom = safaricomPrefixes.some(p => clean.startsWith(p));
    const isAirtel = airtelPrefixes.some(p => clean.startsWith(p));
    const isTelkom = telkomPrefixes.some(p => clean.startsWith(p));
    const isEquitel = equitelPrefixes.some(p => clean.startsWith(p));

    if (isSafaricom) {
      carrier = "Safaricom (M-Pesa Network)";
      color = "bg-green-100 text-green-800 border-green-300";
    } else if (isAirtel) {
      carrier = "Airtel Kenya";
      color = "bg-red-100 text-red-800 border-red-300";
    } else if (isTelkom) {
      carrier = "Telkom Kenya";
      color = "bg-blue-100 text-blue-800 border-blue-300";
    } else if (isEquitel) {
      carrier = "Equitel (Finserve)";
      color = "bg-amber-100 text-amber-800 border-amber-300";
    }

    setValidationResult({
      valid: isSafaricom || isAirtel || isTelkom || isEquitel,
      carrier,
      color,
      formatted: "+254 " + clean.substring(1),
      networkType: "Mobile GSM",
      error: isSafaricom || isAirtel || isTelkom || isEquitel ? null : "Not registered under official Kenyan mobile prefix blocks."
    });
  };

  useEffect(() => {
    handleValidatePhone();
  }, [validatePhone]);

  // --- 4. Random Contact Generator ---
  const [generateQty, setGenerateQty] = useState(5);
  const [generatedContacts, setGeneratedContacts] = useState<any[]>([]);

  const handleGenerateContacts = () => {
    const firstNames = ["John", "Mary", "David", "Grace", "Joseph", "Ann", "Peter", "Jane", "James", "Sarah", "Kevin", "Mercy", "Brian", "Faith", "Moses", "Hellen", "Daniel", "Alice", "Michael", "Joy"];
    const lastNames = ["Kamau", "Onyango", "Kipkorir", "Mwangi", "Wanjiku", "Odhiambo", "Cheruiyot", "Njoroge", "Otieno", "Chebet", "Maina", "Achieng", "Kipruto", "Karanja", "Atieno", "Kiplagat", "Githinji", "Omwamba", "Mutua", "Nduta"];
    const prefixes = ["0722", "0720", "0712", "0705", "0790", "0745", "0733", "0752", "0780", "0110", "0100", "0772"];
    
    const results = [];
    for (let i = 0; i < generateQty; i++) {
      const fn = firstNames[Math.floor(Math.random() * firstNames.length)];
      const ln = lastNames[Math.floor(Math.random() * lastNames.length)];
      const pref = prefixes[Math.floor(Math.random() * prefixes.length)];
      const suffix = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digits
      const phone = pref + suffix;
      results.push({ name: `${fn} ${ln}`, phone: "+254 " + phone.substring(1) });
    }
    setGeneratedContacts(results);
  };

  useEffect(() => {
    if (generatedContacts.length === 0) {
      handleGenerateContacts();
    }
  }, []);

  const downloadContactsCSV = () => {
    let csv = "Name,Phone\n";
    generatedContacts.forEach(c => {
      csv += `"${c.name}","${c.phone}"\n`;
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "kenya_tools_random_contacts.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- 5. Duplicate Number Remover ---
  const [duplicateInput, setDuplicateInput] = useState("0722111222\n0733444555\n0722111222\n+254711222333\n0711222333");
  const [deduplicatedList, setDeduplicatedList] = useState<string[]>([]);
  const [dupStats, setDupStats] = useState({ original: 0, unique: 0, removed: 0 });

  const handleDeduplicate = () => {
    const lines = duplicateInput.split(/[\n,;]+/).map(l => l.trim()).filter(l => l.length > 0);
    const unique = Array.from(new Set(lines));
    setDeduplicatedList(unique);
    setDupStats({
      original: lines.length,
      unique: unique.length,
      removed: lines.length - unique.length
    });
  };

  useEffect(() => {
    handleDeduplicate();
  }, [duplicateInput]);

  // --- 6. CSV Contact Formatter ---
  const [csvInput, setCsvInput] = useState("Kamau, 0722000111\nWanjiku, 0712222333\nOchieng, 0110444555");
  const [formattedCSV, setFormattedCSV] = useState("");

  const handleCSVFormatting = () => {
    const lines = csvInput.split("\n").map(l => l.trim()).filter(l => l.length > 0);
    let output = "Name,Given Name,Family Name,Phone 1 - Value,Group Membership\n";
    
    lines.forEach(line => {
      const parts = line.split(/[,;\t]+/).map(p => p.trim());
      if (parts.length >= 2) {
        const name = parts[0];
        let phone = parts[1].replace(/\D/g, "");
        if (phone.startsWith("0")) phone = "254" + phone.substring(1);
        if (!phone.startsWith("254") && phone.length === 9) phone = "254" + phone;
        phone = "+" + phone;
        
        const first = name.split(" ")[0] || name;
        const last = name.split(" ").slice(1).join(" ") || "";
        output += `"${name}","${first}","${last}","${phone}","My Contacts"\n`;
      } else if (parts.length === 1 && parts[0].length > 0) {
        // If just a number
        let phone = parts[0].replace(/\D/g, "");
        if (phone.startsWith("0")) phone = "254" + phone.substring(1);
        phone = "+" + phone;
        output += `"Contact ${phone}","Contact","${phone}","${phone}","My Contacts"\n`;
      }
    });
    setFormattedCSV(output);
  };

  useEffect(() => {
    handleCSVFormatting();
  }, [csvInput]);

  const downloadCSVFormatterFile = () => {
    const blob = new Blob([formattedCSV], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "formatted_google_contacts.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- 7. Contact List Cleaner ---
  const [cleanerInput, setCleanerInput] = useState("John: 0722-000 111, Mary: +254 (0) 711 222 333 / WhatsApp, Tel: 0110444555!");
  const [cleanedOutput, setCleanedOutput] = useState("");

  const handleCleanContacts = () => {
    // Regex search for phone numbers
    // Match standard local 07xx/01xx numbers, +254, etc.
    const regex = /(\+?254|0)[17]\d{8}/g;
    const rawMatches = cleanerInput.replace(/[\s-()]/g, "").match(regex) || [];
    
    const formatted = rawMatches.map((num, idx) => {
      let clean = num;
      if (clean.startsWith("0")) {
        clean = "+254" + clean.substring(1);
      } else if (clean.startsWith("254")) {
        clean = "+" + clean;
      }
      return `${idx + 1}. ${clean}`;
    });
    setCleanedOutput(formatted.join("\n"));
  };

  useEffect(() => {
    handleCleanContacts();
  }, [cleanerInput]);

  // --- 8. Time Zone Message Planner ---
  const [messageHour, setMessageHour] = useState(14); // 2:00 PM local
  const [selectedZone, setSelectedZone] = useState("UTC");
  
  const getZoneTime = (hour: number, zone: string) => {
    // Local is EAT (UTC +3)
    let diff = 0;
    if (zone === "UTC" || zone === "GMT") diff = -3;
    else if (zone === "EST") diff = -8;
    else if (zone === "PST") diff = -11;
    else if (zone === "IST") diff = 2.5;
    else if (zone === "CET") diff = -1;

    let targetHour = (hour + diff + 24) % 24;
    const formatHour = (h: number) => {
      const period = h >= 12 ? "PM" : "AM";
      const displayH = h % 12 === 0 ? 12 : Math.floor(h % 12);
      const displayM = h % 1 === 0.5 ? "30" : "00";
      return `${displayH}:${displayM} ${period}`;
    };

    return formatHour(targetHour);
  };

  // --- 9. Date Calculator ---
  const [baseDate, setBaseDate] = useState(new Date().toISOString().substring(0, 10));
  const [calcAmount, setCalcAmount] = useState(30);
  const [calcUnit, setCalcUnit] = useState<"days" | "weeks" | "months">("days");
  const [calcOperation, setCalcOperation] = useState<"add" | "subtract">("add");
  const [calcResult, setCalcResult] = useState("");

  const handleCalculateDate = () => {
    const d = new Date(baseDate);
    if (isNaN(d.getTime())) return;

    let multiplier = calcOperation === "add" ? 1 : -1;
    let daysToShift = calcAmount * multiplier;

    if (calcUnit === "days") {
      d.setDate(d.getDate() + daysToShift);
    } else if (calcUnit === "weeks") {
      d.setDate(d.getDate() + (daysToShift * 7));
    } else if (calcUnit === "months") {
      d.setMonth(d.getMonth() + daysToShift);
    }

    const options: Intl.DateTimeFormatOptions = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    setCalcResult(d.toLocaleDateString("en-KE", options));
  };

  useEffect(() => {
    handleCalculateDate();
  }, [baseDate, calcAmount, calcUnit, calcOperation]);

  // --- 10. Character Counter ---
  const [charText, setCharText] = useState("Welcome to Kenya Tools - Premium Client-Side Web Utilities!");
  const charCount = charText.length;
  const wordCount = charText.trim() === "" ? 0 : charText.trim().split(/\s+/).length;
  const lineCount = charText.split("\n").length;
  const sentenceCount = charText.split(/[.!?]+/).filter(Boolean).length;
  const byteCount = new Blob([charText]).size;

  return (
    <div className="space-y-6 animate-fade-in text-black dark:text-black">
      {/* Tool Header Banner */}
      <div className="bento-card bg-gradient-to-r from-teal-500 to-emerald-600 p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest bg-black/30 px-2 py-1 rounded">
            Suite: Utility Helpers
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight mt-1.5">
            Kenyan Standard Web Utility Tools
          </h1>
          <p className="text-xs text-teal-100 font-bold mt-1 max-w-xl">
            Essential tools including validated formats, duplicate filters, CSV converters, planners, and offline text checkers.
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center border border-white/10 shadow-inner">
          <Wrench className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Grid Menu of Subtools */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { id: "phone-formatter-intl", name: "Intl Phone Formatter" },
          { id: "country-code-finder", name: "Country Code Finder" },
          { id: "phone-validator", name: "Phone Validator" },
          { id: "random-contact", name: "Contact Generator" },
          { id: "duplicate-number-remover", name: "Duplicate Filter" },
          { id: "csv-formatter", name: "CSV Formatter" },
          { id: "contact-cleaner", name: "Contact Cleaner" },
          { id: "tz-message-planner", name: "Timezone Planner" },
          { id: "date-calculator-util", name: "Date Calculator" },
          { id: "char-counter-util", name: "Character Counter" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`p-2.5 rounded-xl border-2 text-[10px] font-black uppercase tracking-tight transition-all text-center ${
              activeTab === tab.id
                ? "bg-teal-500 border-black text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                : "bg-white border-transparent hover:border-black text-black hover:bg-slate-50"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Active Work Area */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Inputs */}
        <div className="md:col-span-7 bento-card p-5 sm:p-6 bg-white space-y-4">
          
          {/* 1. International Phone Formatter */}
          {activeTab === "phone-formatter-intl" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">International Phone Formatter</h2>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Target Country Code</label>
                <select 
                  value={intlPrefix} 
                  onChange={(e) => setIntlPrefix(e.target.value)}
                  className="w-full p-2 border-2 border-black rounded-xl text-xs font-bold"
                >
                  <option value="+254">Kenya (+254)</option>
                  <option value="+256">Uganda (+256)</option>
                  <option value="+255">Tanzania (+255)</option>
                  <option value="+250">Rwanda (+250)</option>
                  <option value="+44">United Kingdom (+44)</option>
                  <option value="+1">United States (+1)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Enter Raw Number</label>
                <input
                  type="text"
                  value={rawPhone}
                  onChange={(e) => setRawPhone(e.target.value)}
                  placeholder="0712345678"
                  className="w-full p-2.5 border-2 border-black rounded-xl text-xs font-black tracking-widest text-center"
                />
                <span className="text-[10px] text-gray-400 font-bold mt-1 block">Supports local leading-zero format or stripped formats.</span>
              </div>
            </div>
          )}

          {/* 2. Country Code Finder */}
          {activeTab === "country-code-finder" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Country Calling Code Finder</h2>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Search by country name or dial code (e.g. Kenya, +254)..."
                  className="w-full pl-9 pr-4 py-2 border-2 border-black rounded-xl text-xs font-bold"
                />
              </div>
              <div className="max-h-60 overflow-y-auto border-2 border-black rounded-xl divide-y divide-gray-200">
                {filteredCountries.map(c => (
                  <div key={c.name} className="p-3 flex justify-between items-center bg-white hover:bg-slate-50">
                    <div className="flex items-center space-x-2 text-xs font-bold">
                      <span className="text-lg">{c.flag}</span>
                      <span>{c.name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-black text-teal-600 bg-teal-50 px-2 py-0.5 border border-teal-200 rounded">
                        {c.code}
                      </span>
                      <button
                        onClick={() => copyToClipboard(c.code, c.name)}
                        className="p-1 border border-black rounded hover:bg-gray-100"
                        title="Copy code"
                      >
                        {copiedId === c.name ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 3. Phone Number Validator */}
          {activeTab === "phone-validator" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Kenyan Mobile Prefix Validator</h2>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Enter Kenyan Phone Number</label>
                <input
                  type="text"
                  value={validatePhone}
                  onChange={(e) => setValidatePhone(e.target.value)}
                  placeholder="e.g. 0722123456"
                  className="w-full p-2.5 border-2 border-black rounded-xl text-xs font-black text-center"
                />
              </div>
              <div className="bg-slate-50 p-3 rounded-xl border border-gray-200 text-xs text-gray-500 font-bold space-y-1">
                <p>Supports validation for Safaricom, Airtel, Telkom, and Equitel prefixes.</p>
                <p>Ensures length complies with CA (Communications Authority) regulations.</p>
              </div>
            </div>
          )}

          {/* 4. Random Contact Generator */}
          {activeTab === "random-contact" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Random Kenyan Contact Generator</h2>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black uppercase mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={generateQty}
                    onChange={(e) => setGenerateQty(Number(e.target.value))}
                    className="w-full p-2 border-2 border-black rounded-xl text-xs font-bold text-center"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={handleGenerateContacts}
                    className="w-full bento-btn bg-teal-500 text-white hover:bg-teal-600 py-2 text-xs uppercase font-black"
                  >
                    Generate Contacts
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 5. Duplicate Number Remover */}
          {activeTab === "duplicate-number-remover" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Duplicate Number Filter</h2>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Paste Numbers List (one per line, or comma-separated)</label>
                <textarea
                  rows={6}
                  value={duplicateInput}
                  onChange={(e) => setDuplicateInput(e.target.value)}
                  placeholder="0722111222&#10;0733444555&#10;0722111222"
                  className="w-full p-2.5 border-2 border-black rounded-xl text-xs font-bold leading-normal font-mono"
                />
              </div>
            </div>
          )}

          {/* 6. CSV Contact Formatter */}
          {activeTab === "csv-formatter" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">CSV Contact List Formatter</h2>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Enter messy names and numbers (Name, Number)</label>
                <textarea
                  rows={6}
                  value={csvInput}
                  onChange={(e) => setCsvInput(e.target.value)}
                  placeholder="Kamau, 0722000111&#10;Wanjiku, 0712222333"
                  className="w-full p-2.5 border-2 border-black rounded-xl text-xs font-bold font-mono"
                />
              </div>
              <p className="text-[10px] text-gray-400 font-bold leading-snug">
                This transforms list datasets into a professional RFC-compliant schema matching Google Contacts import fields exactly.
              </p>
            </div>
          )}

          {/* 7. Contact List Cleaner */}
          {activeTab === "contact-cleaner" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Messy Text Contact Extractor &amp; Cleaner</h2>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Paste Rich Text, Chats, or Document Extracts</label>
                <textarea
                  rows={6}
                  value={cleanerInput}
                  onChange={(e) => setCleanerInput(e.target.value)}
                  placeholder="Paste text with mixed characters, phone numbers..."
                  className="w-full p-2.5 border-2 border-black rounded-xl text-xs font-bold font-mono"
                />
              </div>
            </div>
          )}

          {/* 8. Time Zone Message Planner */}
          {activeTab === "tz-message-planner" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Cross Timezone Message Scheduler</h2>
              <div>
                <label className="block text-xs font-black uppercase mb-1">
                  Select Local Hour (East Africa Time - Nairobi, KES): <strong>{messageHour}:00 ({messageHour >= 12 ? "PM" : "AM"})</strong>
                </label>
                <input
                  type="range"
                  min="0"
                  max="23"
                  value={messageHour}
                  onChange={(e) => setMessageHour(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Target Client Time Zone</label>
                <select
                  value={selectedZone}
                  onChange={(e) => setSelectedZone(e.target.value)}
                  className="w-full p-2 border-2 border-black rounded-xl text-xs font-bold"
                >
                  <option value="UTC">UTC / GMT (London -3 hrs)</option>
                  <option value="EST">EST (New York -8 hrs)</option>
                  <option value="PST">PST (Los Angeles -11 hrs)</option>
                  <option value="CET">CET (Berlin / Paris -1 hr)</option>
                  <option value="IST">IST (New Delhi +2.5 hrs)</option>
                </select>
              </div>
            </div>
          )}

          {/* 9. Date Calculator */}
          {activeTab === "date-calculator-util" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Dynamic Date Calendar Shift Solver</h2>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-black uppercase mb-1">Base Date</label>
                  <input
                    type="date"
                    value={baseDate}
                    onChange={(e) => setBaseDate(e.target.value)}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold text-center"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase mb-1">Shift Direction</label>
                  <select
                    value={calcOperation}
                    onChange={(e) => setCalcOperation(e.target.value as "add" | "subtract")}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold"
                  >
                    <option value="add">Add (+)</option>
                    <option value="subtract">Subtract (-)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-black uppercase mb-1">Shift Amount</label>
                  <input
                    type="number"
                    min="1"
                    value={calcAmount}
                    onChange={(e) => setCalcAmount(Number(e.target.value))}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold text-center"
                  />
                </div>
                <div>
                  <label className="block font-black uppercase mb-1">Time Unit</label>
                  <select
                    value={calcUnit}
                    onChange={(e) => setCalcUnit(e.target.value as "days" | "weeks" | "months")}
                    className="w-full p-2 border-2 border-black rounded-xl font-bold"
                  >
                    <option value="days">Days</option>
                    <option value="weeks">Weeks</option>
                    <option value="months">Months</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* 10. Character Counter */}
          {activeTab === "char-counter-util" && (
            <div className="space-y-4">
              <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2">Comprehensive Text Character Audit</h2>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Paste content below</label>
                <textarea
                  rows={6}
                  value={charText}
                  onChange={(e) => setCharText(e.target.value)}
                  placeholder="Start typing..."
                  className="w-full p-2.5 border-2 border-black rounded-xl text-xs font-bold"
                />
              </div>
            </div>
          )}

        </div>

        {/* Right Side: Outputs */}
        <div className="md:col-span-5 space-y-4">
          <div className="bento-card p-5 bg-slate-50 border border-slate-200 space-y-4">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-teal-600">Processed Output Results</h3>
            
            {/* 1. International Phone Formatter */}
            {activeTab === "phone-formatter-intl" && (
              <div className="space-y-3">
                <div className="bg-white p-3.5 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-0.5">E.164 Clean Payout Format</span>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-black font-mono">{phoneFormats.plain}</span>
                    <button
                      onClick={() => copyToClipboard(phoneFormats.plain, "intl-plain")}
                      className="p-1 border border-black rounded hover:bg-gray-100"
                    >
                      {copiedId === "intl-plain" ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="bg-white p-3.5 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-0.5">Readable Spaced Format</span>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-black font-mono">{phoneFormats.readable}</span>
                    <button
                      onClick={() => copyToClipboard(phoneFormats.readable, "intl-spaced")}
                      className="p-1 border border-black rounded hover:bg-gray-100"
                    >
                      {copiedId === "intl-spaced" ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="bg-white p-3.5 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-0.5">WhatsApp wa.me link URL</span>
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-[10px] font-mono text-gray-500 overflow-hidden text-ellipsis whitespace-nowrap">{phoneFormats.whatsapp}</span>
                    <button
                      onClick={() => copyToClipboard(phoneFormats.whatsapp, "intl-wa")}
                      className="p-1 border border-black rounded hover:bg-gray-100 shrink-0"
                    >
                      {copiedId === "intl-wa" ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 2. Country Code Finder */}
            {activeTab === "country-code-finder" && (
              <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center py-8">
                <p className="text-xs font-bold text-gray-400 uppercase">Selected Code Code</p>
                <p className="text-2xl font-black text-teal-600 mt-1">Global Standard Index</p>
                <p className="text-[10px] text-gray-500 mt-2 font-bold leading-normal max-w-xs mx-auto">
                  Click the copy button adjacent to any country in the searchable matrix on the left to copy codes to your device memory instantly.
                </p>
              </div>
            )}

            {/* 3. Phone Number Validator */}
            {activeTab === "phone-validator" && validationResult && (
              <div className="space-y-3">
                <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Validation Verdict</span>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-black uppercase border ${
                    validationResult.valid 
                      ? "bg-green-50 border-green-500 text-green-700" 
                      : "bg-red-50 border-red-500 text-red-700"
                  }`}>
                    {validationResult.valid ? "VALID NUMERIC PREFIX" : "INVALID / SUSPICIOUS"}
                  </span>
                  
                  {validationResult.error && (
                    <p className="text-xs text-red-600 font-bold mt-2">{validationResult.error}</p>
                  )}
                </div>

                {validationResult.valid && (
                  <div className="bg-white p-4 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400 font-bold">Identified Carrier:</span>
                      <span className="font-black text-black">{validationResult.carrier}</span>
                    </div>
                    <hr className="border-gray-100" />
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400 font-bold">CA Standard Format:</span>
                      <span className="font-black font-mono text-black">{validationResult.formatted}</span>
                    </div>
                    <hr className="border-gray-100" />
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400 font-bold">Line Network Type:</span>
                      <span className="font-black text-black">{validationResult.networkType}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4. Random Contact Generator */}
            {activeTab === "random-contact" && (
              <div className="space-y-3">
                <div className="bg-white border-2 border-black rounded-xl p-3 max-h-56 overflow-y-auto space-y-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-mono text-xs">
                  {generatedContacts.map((c, i) => (
                    <div key={i} className="flex justify-between items-center py-1 border-b border-gray-100 last:border-0">
                      <span className="font-bold text-gray-700">{c.name}</span>
                      <span className="font-black text-teal-600">{c.phone}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={downloadContactsCSV}
                    className="w-full bento-btn bg-teal-500 text-white hover:bg-teal-600 text-[10px] uppercase font-black py-2 flex items-center justify-center space-x-1"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download CSV</span>
                  </button>
                </div>
              </div>
            )}

            {/* 5. Duplicate Number Remover */}
            {activeTab === "duplicate-number-remover" && (
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="bg-white p-2 border-2 border-black rounded-xl">
                    <span className="block text-[8px] text-gray-400 font-bold uppercase">Original</span>
                    <span className="text-sm font-black">{dupStats.original}</span>
                  </div>
                  <div className="bg-white p-2 border-2 border-black rounded-xl text-teal-600">
                    <span className="block text-[8px] text-gray-400 font-bold uppercase">Unique</span>
                    <span className="text-sm font-black">{dupStats.unique}</span>
                  </div>
                  <div className="bg-white p-2 border-2 border-black rounded-xl text-red-600">
                    <span className="block text-[8px] text-gray-400 font-bold uppercase">Removed</span>
                    <span className="text-sm font-black">{dupStats.removed}</span>
                  </div>
                </div>

                <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] text-gray-400 font-black uppercase">Filtered List</span>
                    <button
                      onClick={() => copyToClipboard(deduplicatedList.join("\n"), "dup-list")}
                      className="p-1 border border-black rounded hover:bg-gray-100"
                    >
                      {copiedId === "dup-list" ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <textarea
                    readOnly
                    rows={4}
                    value={deduplicatedList.join("\n")}
                    className="w-full p-1 bg-slate-50 border-0 text-xs font-mono font-bold select-all rounded"
                  />
                </div>
              </div>
            )}

            {/* 6. CSV Contact Formatter */}
            {activeTab === "csv-formatter" && (
              <div className="space-y-3">
                <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] text-gray-400 font-black uppercase">CSV Output Preview</span>
                    <button
                      onClick={() => copyToClipboard(formattedCSV, "csv-copy")}
                      className="p-1 border border-black rounded hover:bg-gray-100"
                    >
                      {copiedId === "csv-copy" ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <textarea
                    readOnly
                    rows={5}
                    value={formattedCSV}
                    className="w-full p-1 bg-slate-50 border-0 text-[10px] font-mono leading-tight rounded text-gray-600 font-bold"
                  />
                </div>

                <button
                  onClick={downloadCSVFormatterFile}
                  className="w-full bento-btn bg-teal-500 text-white hover:bg-teal-600 py-2.5 text-xs font-black uppercase flex items-center justify-center space-x-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Google Contacts CSV</span>
                </button>
              </div>
            )}

            {/* 7. Contact List Cleaner */}
            {activeTab === "contact-cleaner" && (
              <div className="space-y-3">
                <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[9px] text-gray-400 font-black uppercase">Extracted Normalized Numbers</span>
                    <button
                      onClick={() => {
                        const justNumbers = cleanedOutput.split("\n").map(l => l.replace(/^\d+\.\s+/, "")).join("\n");
                        copyToClipboard(justNumbers, "clean-copy");
                      }}
                      className="p-1 border border-black rounded hover:bg-gray-100"
                    >
                      {copiedId === "clean-copy" ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  {cleanedOutput ? (
                    <textarea
                      readOnly
                      rows={5}
                      value={cleanedOutput}
                      className="w-full p-1 bg-slate-50 border-0 text-xs font-mono font-bold leading-normal rounded"
                    />
                  ) : (
                    <div className="text-center py-6 text-xs text-gray-400 font-bold">
                      No matching valid Kenyan phone formats extracted yet.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 8. Time Zone Message Planner */}
            {activeTab === "tz-message-planner" && (
              <div className="space-y-3">
                <div className="bg-white p-3.5 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-0.5">Target Client's Hour</span>
                  <p className="text-2xl font-black text-teal-600 tracking-tight">
                    {getZoneTime(messageHour, selectedZone)}
                  </p>
                  <span className="inline-block px-2 py-0.5 border border-slate-200 rounded text-[9px] bg-slate-50 text-gray-500 font-bold mt-1">
                    Zone: {selectedZone}
                  </span>
                </div>

                <div className="bg-white p-3 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Copyable Schedule Note</span>
                  <p className="text-xs font-bold text-gray-700 leading-normal mb-2">
                    "Hi there, let's connect at {messageHour}:00 PM EAT (which is {getZoneTime(messageHour, selectedZone)} your time)!"
                  </p>
                  <button
                    onClick={() => copyToClipboard(`Hi there, let's connect at ${messageHour >= 12 ? messageHour % 12 || 12 : messageHour}:00 ${messageHour >= 12 ? "PM" : "AM"} EAT (which is ${getZoneTime(messageHour, selectedZone)} your local time)!`, "tz-notecopy")}
                    className="w-full text-center py-1.5 bg-slate-100 hover:bg-slate-200 border border-black rounded-lg text-[10px] uppercase font-black"
                  >
                    {copiedId === "tz-notecopy" ? "Copied! ✓" : "Copy Schedule Text"}
                  </button>
                </div>
              </div>
            )}

            {/* 9. Date Calculator */}
            {activeTab === "date-calculator-util" && (
              <div className="bg-white p-5 border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center py-8">
                <span className="block text-[9px] text-gray-400 font-black uppercase mb-1">Calculated Target Calendar Date</span>
                <p className="text-lg font-black text-teal-600 leading-tight">
                  {calcResult || "Calculating..."}
                </p>
                <button
                  onClick={() => copyToClipboard(calcResult, "date-calc")}
                  className="mt-4 px-4 py-1.5 border-2 border-black bg-white hover:bg-slate-50 text-xs font-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                >
                  {copiedId === "date-calc" ? "Copied! ✓" : "Copy Date String"}
                </button>
              </div>
            )}

            {/* 10. Character Counter */}
            {activeTab === "char-counter-util" && (
              <div className="grid grid-cols-2 gap-2 text-xs font-bold text-gray-700">
                <div className="bg-white p-2.5 border-2 border-black rounded-xl">
                  <span className="block text-[8px] text-gray-400 uppercase">Characters</span>
                  <span className="text-base font-black text-teal-600">{charCount}</span>
                </div>
                <div className="bg-white p-2.5 border-2 border-black rounded-xl">
                  <span className="block text-[8px] text-gray-400 uppercase">Words</span>
                  <span className="text-base font-black text-teal-600">{wordCount}</span>
                </div>
                <div className="bg-white p-2.5 border-2 border-black rounded-xl">
                  <span className="block text-[8px] text-gray-400 uppercase">Lines</span>
                  <span className="text-base font-black text-teal-600">{lineCount}</span>
                </div>
                <div className="bg-white p-2.5 border-2 border-black rounded-xl">
                  <span className="block text-[8px] text-gray-400 uppercase">Bytes (UTF-8)</span>
                  <span className="text-base font-black text-teal-600">{byteCount}</span>
                </div>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
