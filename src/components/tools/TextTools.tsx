import React, { useState } from "react";
import { Copy, Check, Type, FileText, ArrowUpDown, AlignLeft, RefreshCw } from "lucide-react";

interface TextToolsProps {
  toolId: string;
}

export const TextTools: React.FC<TextToolsProps> = ({ toolId }) => {
  const [inputText, setInputText] = useState("Kenya is a beautiful country in East Africa, famous for its scenic landscapes and vast wildlife preserves.");
  const [copied, setCopied] = useState<string | null>(null);

  const triggerCopy = (text: string, id = "default") => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  // 1, 2, 7, 8, 9. Counters & Calculators
  const getStats = (text: string) => {
    const charsWithSpaces = text.length;
    const charsWithoutSpaces = text.replace(/\s/g, "").length;
    
    const wordsArray = text.trim().split(/\s+/).filter(w => w.length > 0);
    const wordsCount = wordsArray.length;
    
    const sentencesCount = text.split(/[\.\!\?]+/).filter(s => s.trim().length > 0).length;
    const linesCount = text.split("\n").length;
    
    const paragraphsCount = text.split(/\n\s*\n/).filter(p => p.trim().length > 0).length;
    
    // Average reading speed: 200 words per minute
    const readingTimeMins = wordsCount / 200;
    const readingTimeSecs = Math.round(readingTimeMins * 60);

    return {
      charsWithSpaces,
      charsWithoutSpaces,
      wordsCount,
      sentencesCount,
      linesCount,
      paragraphsCount,
      readingTime: readingTimeSecs < 60 ? `${readingTimeSecs} seconds` : `${Math.floor(readingTimeSecs / 60)}m ${readingTimeSecs % 60}s`
    };
  };

  const stats = getStats(inputText);

  // 3. Case Converter
  const convertCase = (type: string) => {
    switch (type) {
      case "upper":
        setInputText(inputText.toUpperCase());
        break;
      case "lower":
        setInputText(inputText.toLowerCase());
        break;
      case "sentence":
        const sentence = inputText
          .toLowerCase()
          .replace(/(^\s*|[.!?]\s+)([a-z])/g, (m) => m.toUpperCase());
        setInputText(sentence);
        break;
      case "title":
        const title = inputText
          .toLowerCase()
          .split(" ")
          .map(w => w.charAt(0).toUpperCase() + w.substring(1))
          .join(" ");
        setInputText(title);
        break;
      case "camel":
        const camel = inputText
          .replace(/[^a-zA-Z0-9 ]/g, "")
          .split(" ")
          .map((w, i) => i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.substring(1).toLowerCase())
          .join("");
        setInputText(camel);
        break;
      case "kebab":
        const kebab = inputText
          .toLowerCase()
          .replace(/[^a-zA-Z0-9 ]/g, "")
          .trim()
          .replace(/\s+/g, "-");
        setInputText(kebab);
        break;
    }
  };

  // 4. Remove Extra Spaces
  const removeExtraSpaces = () => {
    const cleaned = inputText
      .replace(/[ \t]+/g, " ") // Consolidate multiple spaces
      .replace(/^[ \t]+|[ \t]+$/gm, "") // Trim leading/trailing spaces per line
      .replace(/\n\s*\n+/g, "\n\n") // Max two consecutive newlines
      .trim();
    setInputText(cleaned);
  };

  // 5. Text Sorter
  const sortLines = (direction: "asc" | "desc" | "length" | "shuffle") => {
    const lines = inputText.split("\n").filter(l => l.length > 0);
    if (direction === "asc") {
      lines.sort((a, b) => a.localeCompare(b));
    } else if (direction === "desc") {
      lines.sort((a, b) => b.localeCompare(a));
    } else if (direction === "length") {
      lines.sort((a, b) => a.length - b.length);
    } else if (direction === "shuffle") {
      for (let i = lines.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [lines[i], lines[j]] = [lines[j], lines[i]];
      }
    }
    setInputText(lines.join("\n"));
  };

  // 6. Duplicate Line Remover
  const removeDuplicateLines = () => {
    const lines = inputText.split("\n");
    const uniqueLines = Array.from(new Set(lines));
    setInputText(uniqueLines.join("\n"));
  };

  // 10. Reverse Text
  const reverseText = (mode: "characters" | "words") => {
    if (mode === "characters") {
      setInputText(inputText.split("").reverse().join(""));
    } else {
      setInputText(inputText.split(/\s+/).reverse().join(" "));
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-sky-50 text-sky-600 rounded-xl">
          <Type className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Text Utility Workspace</h2>
          <p className="text-sm text-gray-500">Fast client-side tools to manipulate, clean, count, and format raw text.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Text Area */}
        <div className="lg:col-span-2 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Input Workspace</label>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Paste your paragraphs, lists, or code logs here to edit..."
              rows={10}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all font-mono text-sm leading-relaxed"
            />
          </div>

          {/* Action Quick Bar */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={removeExtraSpaces}
              className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-lg transition-all"
            >
              Remove Extra Spaces
            </button>
            <button
              onClick={removeDuplicateLines}
              className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-xs rounded-lg transition-all"
            >
              Remove Duplicate Lines
            </button>
            <button
              onClick={() => triggerCopy(inputText, "workspace")}
              className="px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs rounded-lg transition-all flex items-center space-x-1"
            >
              {copied === "workspace" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>Copy Output</span>
            </button>
            <button
              onClick={() => setInputText("")}
              className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold text-xs rounded-lg transition-all"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Dynamic Tool Controls and Counters */}
        <div className="space-y-6">
          {/* Quick Stats Grid */}
          <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl space-y-3">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center space-x-1.5">
              <FileText className="w-3.5 h-3.5" />
              <span>Real-Time Statistics</span>
            </h3>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm">
                <span className="block text-[10px] text-gray-400 font-bold uppercase">Words</span>
                <span className="text-base font-extrabold text-gray-800">{stats.wordsCount}</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm">
                <span className="block text-[10px] text-gray-400 font-bold uppercase">Characters</span>
                <span className="text-base font-extrabold text-gray-800">{stats.charsWithSpaces}</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm">
                <span className="block text-[10px] text-gray-400 font-bold uppercase">Lines</span>
                <span className="text-base font-extrabold text-gray-800">{stats.linesCount}</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm">
                <span className="block text-[10px] text-gray-400 font-bold uppercase">Paragraphs</span>
                <span className="text-base font-extrabold text-gray-800">{stats.paragraphsCount}</span>
              </div>
            </div>
            <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm flex justify-between items-center text-xs">
              <span className="text-gray-400 font-bold uppercase tracking-wider">Est. Reading Time</span>
              <span className="font-extrabold text-sky-600">{stats.readingTime}</span>
            </div>
          </div>

          {/* Interactive Functions */}
          <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl space-y-4">
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <AlignLeft className="w-3.5 h-3.5" />
                <span>Case Transformers</span>
              </h4>
              <div className="grid grid-cols-2 gap-1.5">
                <button onClick={() => convertCase("upper")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">UPPER</button>
                <button onClick={() => convertCase("lower")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">lower</button>
                <button onClick={() => convertCase("sentence")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">Sentence case</button>
                <button onClick={() => convertCase("title")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">Title Case</button>
                <button onClick={() => convertCase("camel")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">camelCase</button>
                <button onClick={() => convertCase("kebab")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">kebab-case</button>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sort Line Lists</span>
              </h4>
              <div className="grid grid-cols-2 gap-1.5">
                <button onClick={() => sortLines("asc")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">A-Z</button>
                <button onClick={() => sortLines("desc")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">Z-A</button>
                <button onClick={() => sortLines("length")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">By Length</button>
                <button onClick={() => sortLines("shuffle")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">Shuffle</button>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                <span>Text Reverser</span>
              </h4>
              <div className="grid grid-cols-2 gap-1.5">
                <button onClick={() => reverseText("characters")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">Letters Reverse</button>
                <button onClick={() => reverseText("words")} className="p-2 bg-white hover:bg-gray-100 text-gray-700 font-bold text-xs rounded-lg border border-gray-100 transition-all">Words Reverse</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
