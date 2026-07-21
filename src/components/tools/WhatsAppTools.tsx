import React, { useState, useRef, useEffect } from "react";
import { generateWithAI } from "../../utils/ai";
import { 
  Copy, Check, Phone, MessageSquare, QrCode, Type, Sparkles, Image as ImageIcon, 
  Crop, RefreshCw, Send, Search, Smile, HelpCircle, FileText, ArrowRight
} from "lucide-react";

interface WhatsAppToolsProps {
  toolId: string;
}

export const WhatsAppTools: React.FC<WhatsAppToolsProps> = ({ toolId }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const triggerCopy = (text: string, id: string = "default") => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  // 1 & 2. Click-to-Chat / Link Generator
  const [phoneNumber, setPhoneNumber] = useState("0712345678");
  const [customMessage, setCustomMessage] = useState("Hello! I am interested in your products.");
  const [generatedLink, setGeneratedLink] = useState("");

  const formatWhatsAppNumber = (num: string) => {
    let cleaned = num.replace(/\D/g, "");
    if (cleaned.startsWith("0")) {
      cleaned = "254" + cleaned.substring(1);
    } else if (cleaned.startsWith("7") || cleaned.startsWith("1")) {
      cleaned = "254" + cleaned;
    }
    return cleaned;
  };

  const handleGenerateLink = () => {
    const cleanNum = formatWhatsAppNumber(phoneNumber);
    const encodedMsg = encodeURIComponent(customMessage);
    const link = `https://wa.me/${cleanNum}?text=${encodedMsg}`;
    setGeneratedLink(link);
  };

  // 3. QR Code Generator (with WhatsApp pre-fill support)
  const [qrText, setQrText] = useState("https://wa.me/254712345678");
  const [qrUrl, setQrUrl] = useState("");
  useEffect(() => {
    if (qrText) {
      setQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrText)}`);
    }
  }, [qrText]);

  // AI-powered tools state (Group Name, Bio, Status, Auto Reply, Greeting, Template)
  const [aiInput, setAiInput] = useState("");
  const [aiTone, setAiTone] = useState("creative");
  const [aiLang, setAiLang] = useState("sheng"); // sheng, swahili, english, mix
  const [aiResult, setAiResult] = useState<string | string[]>([]);
  const [aiLoading, setAiLoading] = useState(false);

  // Fallbacks for AI tools if Gemini is unavailable
  const generateLocalFallback = (type: string) => {
    const fallbacks: Record<string, string[]> = {
      groupname: [
        "Chama Boys & Girls 💸",
        "Rongai Express 🚀",
        "Wasee wa Lokol 🌍",
        "Soko Mpya Deals 👜",
        "Family Gathering 🏠",
        "Wakulima Traders 🌽"
      ],
      bio: [
        "Keeping it simple, living in +254 🌍",
        "Hustling hard in silence, letting M-Pesa do the noise 💸",
        "Mambo bado, mapambano yanaendelea! 💪",
        "Focus on the goal, everything else is noise. ✨",
        "Siri ya mafanikio ni bidii tu. 🛠️"
      ],
      status: [
        "Success is not final, failure is not fatal: it is the courage to continue that counts. 🌟",
        "Ujana ni moshi, hakikisha unajenga chako mapema. 🏡",
        "M-Pesa balance increases when you focus on your hustle, not gossip. 📈",
        "Grateful for another beautiful sunrise in Kenya. 🇰🇪"
      ],
      autoreply: [
        "Habari! Thank you for contacting us. We are currently away but we'll respond shortly. M-Pesa Till: 123456.",
        "Hello! I'm in a meeting. If it is urgent, please call. Otherwise, text and I will get back to you! 👋"
      ],
      greeting: [
        "Mambo! Karibu sana. Hope you are having a productive day!",
        "Habari yako! How can we assist you today? Feel free to ask anything.",
        "Sasa! Hope you're doing awesome. Let me know how I can help."
      ],
      template: [
        "Order Confirmation:\nHi [Name], your order for [Item] has been received! Total: KES [Price]. Delivery scheduled for tomorrow. Thank you for shopping with us! 🛍️",
        "Meeting Reminder:\nHi [Name], looking forward to our meeting today at [Time] near [Location]. Let me know if we are still on! 👍"
      ]
    };
    return fallbacks[type] || ["Something went wrong. Let's try again."];
  };

  const handleAiGeneration = async (type: string) => {
    setAiLoading(true);
    setAiResult([]);
    
    let prompt = "";
    let systemInstruction = "";

    switch(type) {
      case "groupname":
        prompt = `Generate 6 catchy, unique WhatsApp group names about: "${aiInput || 'Friends'}". Tone: ${aiTone}, Language style: ${aiLang === 'sheng' ? 'Sheng/Slang' : aiLang}.`;
        systemInstruction = "You are a professional copywriter who specializes in naming WhatsApp groups for Kenyans. Use Swahili/Sheng and English blends where creative. Output only a list of 6 names, one per line. Use emojis.";
        break;
      case "bio":
        prompt = `Generate 5 creative, short WhatsApp bios based on: "${aiInput || 'Hustler & coder'}". Tone: ${aiTone}, Language style: ${aiLang}.`;
        systemInstruction = "You are a bio creator. Output exactly 5 bios, one per line, incorporating relevant emojis. Keep them under 130 characters each. Make them relatable to Kenyan vibes.";
        break;
      case "status":
        prompt = `Generate 4 thoughtful WhatsApp Status quotes about: "${aiInput || 'Motivation'}". Tone: ${aiTone}, Language: ${aiLang}.`;
        systemInstruction = "Generate exactly 4 status messages, one per line. They should be inspiring, humorous, or motivational. Tailored for Kenyan contexts.";
        break;
      case "autoreply":
        prompt = `Generate 3 professional/friendly WhatsApp Business Auto Reply messages for: "${aiInput || 'General Inquiry'}". Tone: ${aiTone}, Language: ${aiLang}. Include placeholders like [Name], [Till Number], [Business Name] if appropriate.`;
        systemInstruction = "Generate exactly 3 variations of automated greetings/away messages. Make them clear and helpful.";
        break;
      case "greeting":
        prompt = `Generate 3 warm custom Greeting Messages for WhatsApp. Tone: ${aiTone}, Language: ${aiLang}. Context: ${aiInput || 'Customer onboarding'}`;
        systemInstruction = "Generate exactly 3 friendly, highly warm WhatsApp welcome greetings.";
        break;
      case "template":
        prompt = `Generate a reusable WhatsApp Message Template for: "${aiInput || 'Delivery confirmation'}". Tone: ${aiTone}, Language: ${aiLang}.`;
        systemInstruction = "Generate a highly structured WhatsApp template with placeholders like [Name], [Amount], [Delivery Date], etc. Return 2 different styles.";
        break;
    }

    try {
      const generatedText = await generateWithAI(prompt, systemInstruction, 0.85);
      if (generatedText) {
        // Split by lines and clean
        const lines = generatedText
          .split("\n")
          .map((l: string) => l.replace(/^\d+[\.\-\)]\s*/, "").trim())
          .filter((l: string) => l.length > 0);
        setAiResult(lines.length > 0 ? lines : [generatedText]);
      } else {
        setAiResult(generateLocalFallback(type));
      }
    } catch (err) {
      console.warn("AI generation failed, loading local fallback...");
      setAiResult(generateLocalFallback(type));
    } finally {
      setAiLoading(false);
    }
  };

  // 7, 8, 9, 10. Text Formatting (Fancy, Bold, Italic, Strikethrough)
  const [formatterInput, setFormatterInput] = useState("Kenya Tools is awesome!");
  const fancyMaps: Record<string, (char: string) => string> = {
    bold: (c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d4d0 + code - 65); // 𝐀
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d4ea + code - 97); // 𝐚
      return c;
    },
    italic: (c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d468 + code - 65); // 𝘈
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d482 + code - 97); // 𝘢
      return c;
    },
    cursive: (c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d49c + code - 65); // 𝒜
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d4b6 + code - 97); // 𝒶
      return c;
    },
    gothic: (c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d504 + code - 65); // 𝔄
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d51e + code - 97); // 𝔞
      return c;
    },
    monospace: (c) => {
      const code = c.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1d670 + code - 65); // 𝙰
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1d68a + code - 97); // 𝚊
      return c;
    }
  };

  const toFancyText = (text: string, type: string) => {
    if (type === "strikethrough") {
      return text.split("").join("\u0336") + "\u0336";
    }
    const mapper = fancyMaps[type];
    if (!mapper) return text;
    return text.split("").map(mapper).join("");
  };

  // 11. Sticker Maker (HTML5 Canvas based)
  const [stickerText, setStickerText] = useState("Sema!");
  const [stickerEmoji, setStickerEmoji] = useState("🇰🇪");
  const [stickerColor, setStickerColor] = useState("#ffffff");
  const [stickerBg, setStickerBg] = useState("#00a884"); // WhatsApp Green
  const [stickerSize, setStickerSize] = useState(40);
  const stickerCanvasRef = useRef<HTMLCanvasElement>(null);

  const drawSticker = () => {
    const canvas = stickerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear
    ctx.clearRect(0, 0, 400, 400);

    // Rounded background
    ctx.fillStyle = stickerBg;
    ctx.beginPath();
    ctx.roundRect(20, 20, 360, 360, 40);
    ctx.fill();

    // Border
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.stroke();

    // Emoji
    ctx.font = "80px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(stickerEmoji, 200, 150);

    // Text
    ctx.fillStyle = stickerColor;
    ctx.font = `bold ${stickerSize}px sans-serif`;
    ctx.fillText(stickerText, 200, 270);
  };

  useEffect(() => {
    drawSticker();
  }, [stickerText, stickerEmoji, stickerColor, stickerBg, stickerSize]);

  const downloadSticker = () => {
    const canvas = stickerCanvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "sticker.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // 12. Image Resizer
  const [resizerImage, setResizerImage] = useState<string | null>(null);
  const [resizedImage, setResizedImage] = useState<string | null>(null);
  const [resizeWidth, setResizeWidth] = useState(800);
  const [resizeHeight, setResizeHeight] = useState(600);
  const [maintainAspect, setMaintainAspect] = useState(true);
  const [originalAspect, setOriginalAspect] = useState(1);
  const resizerCanvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setResizerImage(event.target?.result as string);
          setResizeWidth(img.width);
          setResizeHeight(img.height);
          setOriginalAspect(img.width / img.height);
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResizeWidthChange = (val: number) => {
    setResizeWidth(val);
    if (maintainAspect) {
      setResizeHeight(Math.round(val / originalAspect));
    }
  };

  const handleResizeHeightChange = (val: number) => {
    setResizeHeight(val);
    if (maintainAspect) {
      setResizeWidth(Math.round(val * originalAspect));
    }
  };

  const processResize = () => {
    if (!resizerImage) return;
    const canvas = resizerCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = resizeWidth;
      canvas.height = resizeHeight;
      ctx.drawImage(img, 0, 0, resizeWidth, resizeHeight);
      setResizedImage(canvas.toDataURL("image/jpeg", 0.9));
    };
    img.src = resizerImage;
  };

  const downloadResized = () => {
    if (!resizedImage) return;
    const link = document.createElement("a");
    link.download = "resized_image.jpg";
    link.href = resizedImage;
    link.click();
  };

  // 13. Profile Picture Cropper (Square Crop 1:1)
  const [cropImage, setCropImage] = useState<string | null>(null);
  const [croppedImage, setCroppedImage] = useState<string | null>(null);
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  const [cropSize, setCropSize] = useState(200);
  const cropCanvasRef = useRef<HTMLCanvasElement>(null);

  const handleCropImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCropImage(event.target?.result as string);
        setCroppedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const processCrop = () => {
    if (!cropImage) return;
    const canvas = cropCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = 500;
      canvas.height = 500;
      // Crop square
      ctx.drawImage(
        img,
        cropX, cropY, cropSize, cropSize, // source crop
        0, 0, 500, 500 // destination square
      );
      setCroppedImage(canvas.toDataURL("image/png"));
    };
    img.src = cropImage;
  };

  // 16. Country Code Finder
  const [countrySearch, setCountrySearch] = useState("");
  const countries = [
    { name: "Kenya", code: "+254", flag: "🇰🇪", iso: "KE" },
    { name: "Uganda", code: "+256", flag: "🇺🇬", iso: "UG" },
    { name: "Tanzania", code: "+255", flag: "🇹🇿", iso: "TZ" },
    { name: "Rwanda", code: "+250", flag: "🇷🇼", iso: "RW" },
    { name: "Burundi", code: "+257", flag: "🇧🇮", iso: "BI" },
    { name: "South Sudan", code: "+211", flag: "🇸🇸", iso: "SS" },
    { name: "Ethiopia", code: "+251", flag: "🇪🇹", iso: "ET" },
    { name: "Somalia", code: "+252", flag: "🇸🇴", iso: "SO" },
    { name: "United Kingdom", code: "+44", flag: "🇬🇧", iso: "GB" },
    { name: "United States", code: "+1", flag: "🇺🇸", iso: "US" },
    { name: "India", code: "+91", flag: "🇮🇳", iso: "IN" },
    { name: "South Africa", code: "+27", flag: "🇿🇦", iso: "ZA" },
    { name: "Nigeria", code: "+234", flag: "🇳🇬", iso: "NG" }
  ];

  const filteredCountries = countries.filter(c => 
    c.name.toLowerCase().includes(countrySearch.toLowerCase()) || 
    c.code.includes(countrySearch)
  );

  // 17. Phone Number Formatter
  const [rawPhone, setRawPhone] = useState("0712345678");
  const getFormats = (num: string) => {
    let clean = num.replace(/\D/g, "");
    if (!clean) return { local: "", intl: "", link: "" };
    
    let base = clean;
    if (clean.startsWith("254")) {
      base = "0" + clean.substring(3);
    } else if (clean.startsWith("254") === false && clean.startsWith("0") === false) {
      base = "0" + clean;
    }

    const localPart = base.startsWith("0") ? base.substring(1) : base;
    const formattedLocal = `0${localPart.substring(0, 3)} ${localPart.substring(3, 6)} ${localPart.substring(6)}`;
    const formattedIntl = `+254 ${localPart.substring(0, 3)} ${localPart.substring(3, 6)} ${localPart.substring(6)}`;
    const formattedLink = `https://wa.me/254${localPart}`;

    return {
      local: formattedLocal.trim(),
      intl: formattedIntl.trim(),
      link: formattedLink
    };
  };

  const formattedResults = getFormats(rawPhone);

  // 18. Character Counter (Simple WhatsApp version)
  const [waCharInput, setWaCharInput] = useState("");

  // 19. Emoji Copier
  const [emojiSearch, setEmojiSearch] = useState("");
  const emojis = [
    { char: "🇰🇪", name: "Kenya Flag" }, { char: "🔥", name: "Fire" },
    { char: "😂", name: "Joy laughing" }, { char: "👍", name: "Thumbs Up" },
    { char: "❤️", name: "Heart red" }, { char: "🙏", name: "Pray" },
    { char: "💸", name: "Money flying" }, { char: "🐐", name: "Goat G.O.A.T" },
    { char: "🚀", name: "Rocket boost" }, { char: "💡", name: "Idea bulb" },
    { char: "☕", name: "Coffee tea" }, { char: "🎉", name: "Party" },
    { char: "✨", name: "Sparkles" }, { char: "📱", name: "Phone" },
    { char: "🤝", name: "Agreement shake" }, { char: "🦁", name: "Lion" },
    { char: "🥑", name: "Avocado" }, { char: "🔑", name: "Key success" }
  ];

  const filteredEmojis = emojis.filter(e => 
    e.name.toLowerCase().includes(emojiSearch.toLowerCase()) || 
    e.char.includes(emojiSearch)
  );

  // Switch Tool Interface
  switch (toolId) {
    case "click-to-chat":
    case "whatsapp-link":
      return (
        <div id="wa-link-generator-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">WhatsApp Link & Click-to-Chat</h2>
              <p className="text-sm text-gray-500">Generate instantly copyable chat links with pre-filled text.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Kenyan Phone Number</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">+254</span>
                <input
                  type="text"
                  value={phoneNumber.startsWith("+254") ? phoneNumber.replace("+254", "") : phoneNumber.startsWith("0") ? phoneNumber.substring(1) : phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="712 345 678"
                  className="w-full pl-16 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Welcome message (Optional)</label>
              <textarea
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Write your custom prefilled text..."
                rows={3}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all resize-none"
              />
            </div>

            <button
              onClick={handleGenerateLink}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center space-x-2"
            >
              <RefreshCw className="w-5 h-5 animate-spin-slow" />
              <span>Generate WhatsApp Link</span>
            </button>

            {generatedLink && (
              <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-100 space-y-3">
                <p className="text-xs font-bold text-emerald-800 uppercase tracking-wide">Your Generated Link:</p>
                <div className="flex items-center space-x-2 bg-white p-3 rounded-lg border border-emerald-200">
                  <input
                    type="text"
                    readOnly
                    value={generatedLink}
                    className="flex-1 text-sm text-gray-700 bg-transparent overflow-ellipsis focus:outline-none"
                  />
                  <button
                    onClick={() => triggerCopy(generatedLink, "link")}
                    className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-md transition-all"
                  >
                    {copied === "link" ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
                <div className="flex space-x-3">
                  <a
                    href={generatedLink}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 text-center bg-white border border-emerald-300 hover:bg-emerald-50 text-emerald-700 font-medium text-sm rounded-lg transition-all flex items-center justify-center space-x-1"
                  >
                    <Send className="w-4 h-4" />
                    <span>Test Link</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      );

    case "qr-code":
      return (
        <div id="wa-qr-generator-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <QrCode className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">WhatsApp QR Code Generator</h2>
              <p className="text-sm text-gray-500">Create a high-quality scan-to-chat QR code.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">QR Target Text or Link</label>
                <input
                  type="text"
                  value={qrText}
                  onChange={(e) => setQrText(e.target.value)}
                  placeholder="https://wa.me/254712345678"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
                />
                <p className="text-xs text-gray-400 mt-1">Tip: Use your WhatsApp link generated above to create a custom chat QR.</p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center bg-gray-50 p-6 rounded-2xl border border-dashed border-gray-200">
              {qrUrl ? (
                <div className="space-y-4 text-center">
                  <img src={qrUrl} alt="WhatsApp QR Code" className="w-44 h-44 bg-white p-3 rounded-xl border border-gray-100 shadow-sm mx-auto" />
                  <a
                    href={qrUrl}
                    download="whatsapp_qr.png"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-lg transition-all"
                  >
                    Download QR Code
                  </a>
                </div>
              ) : (
                <HelpCircle className="w-12 h-12 text-gray-300" />
              )}
            </div>
          </div>
        </div>
      );

    case "group-name":
    case "bio":
    case "status":
    case "auto-reply":
    case "greeting-message":
    case "message-template":
      const mapping: Record<string, { title: string; placeholder: string; label: string; system: string; type: string }> = {
        "group-name": {
          title: "AI Group Name Generator",
          placeholder: "e.g., Football Club, Family Estate, Business Deal, Wedding Chama",
          label: "What is your WhatsApp Group about?",
          system: "groupname",
          type: "Group Names"
        },
        "bio": {
          title: "AI WhatsApp Bio Generator",
          placeholder: "e.g., Tech developer who loves coffee, Quiet entrepreneur",
          label: "Describe your vibe, profession or hobby:",
          system: "bio",
          type: "WhatsApp Bios"
        },
        "status": {
          title: "AI WhatsApp Status Generator",
          placeholder: "e.g., Motivation for monday, business achievements, funny quotes",
          label: "What is the topic of your status?",
          system: "status",
          type: "Status Messages"
        },
        "auto-reply": {
          title: "AI Auto Reply Generator",
          placeholder: "e.g., Shoe shop order receipt, away message, vacation reply",
          label: "What is the purpose of this auto reply?",
          system: "autoreply",
          type: "Auto-Reply Texts"
        },
        "greeting-message": {
          title: "AI Greeting Message Generator",
          placeholder: "e.g., Customer welcome message, weekend greeting",
          label: "Greeting topic or event details:",
          system: "greeting",
          type: "Greeting Templates"
        },
        "message-template": {
          title: "AI Message Template Generator",
          placeholder: "e.g., Payment remainder with details, event announcement",
          label: "Template description/fields to include:",
          system: "template",
          type: "Templates"
        }
      };

      const currentConfig = mapping[toolId];

      return (
        <div id="wa-ai-generator-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{currentConfig.title}</h2>
              <p className="text-sm text-gray-500">AI-powered content writer tailored for WhatsApp.</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">{currentConfig.label}</label>
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder={currentConfig.placeholder}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Tone</label>
                <select
                  value={aiTone}
                  onChange={(e) => setAiTone(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                >
                  <option value="creative">Creative / Smart</option>
                  <option value="professional">Professional</option>
                  <option value="humorous">Funny / Chill</option>
                  <option value="motivational">Inspirational</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Language Style</label>
                <select
                  value={aiLang}
                  onChange={(e) => setAiLang(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
                >
                  <option value="sheng">Sheng Blend (Kenyan Slang)</option>
                  <option value="swahili">Kiswahili Sanifu</option>
                  <option value="english">English</option>
                  <option value="mix">Swahili-English Mix</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => handleAiGeneration(currentConfig.system)}
              disabled={aiLoading}
              className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>{aiLoading ? "Writing with Gemini..." : "Generate with AI"}</span>
            </button>

            {aiResult.length > 0 && (
              <div className="mt-6 space-y-3">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Suggested {currentConfig.type}:</p>
                <div className="space-y-3">
                  {(Array.isArray(aiResult) ? aiResult : [aiResult]).map((resultText, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex justify-between items-start space-x-3 hover:border-emerald-200 transition-all"
                    >
                      <span className="text-sm text-gray-800 font-medium whitespace-pre-wrap flex-1">{resultText}</span>
                      <button
                        onClick={() => triggerCopy(resultText, `ai-${index}`)}
                        className="p-1.5 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all flex-shrink-0"
                      >
                        {copied === `ai-${index}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      );

    case "fancy-text":
    case "bold-text":
    case "italic-text":
    case "strikethrough-text":
      return (
        <div id="wa-text-formatter-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Type className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">WhatsApp Font Styler & Text Generator</h2>
              <p className="text-sm text-gray-500">Style your text with cool Unicode symbols and standard WhatsApp markups.</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Input your normal text</label>
              <input
                type="text"
                value={formatterInput}
                onChange={(e) => setFormatterInput(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-medium"
              />
            </div>

            <div className="space-y-4 mt-6">
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider">Outputs (Click to Copy):</label>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: "Raw Bold (*bold*)", val: `*${formatterInput}*` },
                  { name: "Raw Italic (_italic_)", val: `_${formatterInput}_` },
                  { name: "Raw Strikethrough (~strike~)", val: `~${formatterInput}~` },
                  { name: "Unicode Bold", val: toFancyText(formatterInput, "bold") },
                  { name: "Unicode Italic", val: toFancyText(formatterInput, "italic") },
                  { name: "Fancy Script", val: toFancyText(formatterInput, "cursive") },
                  { name: "Gothic Text", val: toFancyText(formatterInput, "gothic") },
                  { name: "Monospace font", val: toFancyText(formatterInput, "monospace") },
                  { name: "Strikethrough Unicode", val: toFancyText(formatterInput, "strikethrough") }
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 hover:bg-gray-100/70 border border-gray-100 rounded-xl flex justify-between items-center transition-all">
                    <div className="overflow-hidden mr-3">
                      <p className="text-xs font-semibold text-gray-400 mb-1">{item.name}</p>
                      <p className="text-sm font-bold text-gray-800 truncate select-all">{item.val}</p>
                    </div>
                    <button
                      onClick={() => triggerCopy(item.val, `fancy-${idx}`)}
                      className="p-2 text-gray-400 hover:text-emerald-600 bg-white hover:bg-emerald-50 rounded-lg border border-gray-100 shadow-sm transition-all"
                    >
                      {copied === `fancy-${idx}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "sticker-maker":
      return (
        <div id="wa-sticker-maker-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Smile className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Custom WhatsApp Sticker Maker</h2>
              <p className="text-sm text-gray-500">Design your own emoji stickers with customized text & badges.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Sticker Text</label>
                <input
                  type="text"
                  maxLength={15}
                  value={stickerText}
                  onChange={(e) => setStickerText(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Sticker Emoji</label>
                <select
                  value={stickerEmoji}
                  onChange={(e) => setStickerEmoji(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none"
                >
                  <option value="🇰🇪">🇰🇪 Kenya</option>
                  <option value="🔥">🔥 Hot</option>
                  <option value="😂">😂 Laugh</option>
                  <option value="👍">👍 Thumbs Up</option>
                  <option value="😎">😎 Cool</option>
                  <option value="🦁">🦁 Lion</option>
                  <option value="💸">💸 Cash</option>
                  <option value="💎">💎 Diamond</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Text Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={stickerColor}
                      onChange={(e) => setStickerColor(e.target.value)}
                      className="w-10 h-10 border border-gray-200 rounded cursor-pointer"
                    />
                    <span className="text-xs font-mono">{stickerColor}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Background Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={stickerBg}
                      onChange={(e) => setStickerBg(e.target.value)}
                      className="w-10 h-10 border border-gray-200 rounded cursor-pointer"
                    />
                    <span className="text-xs font-mono">{stickerBg}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Text Size</label>
                <input
                  type="range"
                  min={25}
                  max={60}
                  value={stickerSize}
                  onChange={(e) => setStickerSize(Number(e.target.value))}
                  className="w-full accent-emerald-600"
                />
              </div>

              <button
                onClick={downloadSticker}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-sm transition-all"
              >
                Download Sticker PNG
              </button>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <span className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-wider">Live Preview</span>
              <canvas
                ref={stickerCanvasRef}
                width={400}
                height={400}
                className="w-64 h-64 bg-transparent border border-dashed border-gray-200 rounded-xl"
              />
            </div>
          </div>
        </div>
      );

    case "image-resizer":
      return (
        <div id="wa-image-resizer-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <ImageIcon className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Online Image Resizer</h2>
              <p className="text-sm text-gray-500">Resize your image files client-side instantly inside the browser.</p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 hover:bg-gray-50/50 transition-all text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                id="resizer-file-upload"
                className="hidden"
              />
              <label htmlFor="resizer-file-upload" className="cursor-pointer space-y-2 block">
                <ImageIcon className="w-10 h-10 text-gray-400 mx-auto" />
                <span className="block text-sm font-semibold text-gray-600">Click to upload image</span>
                <span className="block text-xs text-gray-400">Supports PNG, JPG, WEBP</span>
              </label>
            </div>

            {resizerImage && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Width (px)</label>
                      <input
                        type="number"
                        value={resizeWidth}
                        onChange={(e) => handleResizeWidthChange(Number(e.target.value))}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Height (px)</label>
                      <input
                        type="number"
                        value={resizeHeight}
                        onChange={(e) => handleResizeHeightChange(Number(e.target.value))}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="aspect-ratio-lock"
                      checked={maintainAspect}
                      onChange={(e) => setMaintainAspect(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                    />
                    <label htmlFor="aspect-ratio-lock" className="text-sm font-medium text-gray-600">Lock Aspect Ratio</label>
                  </div>

                  <button
                    onClick={processResize}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-sm transition-all"
                  >
                    Generate Resized Image
                  </button>

                  {resizedImage && (
                    <button
                      onClick={downloadResized}
                      className="w-full py-3 bg-gray-900 hover:bg-black text-white font-semibold rounded-xl shadow-sm transition-all"
                    >
                      Download Resized Image
                    </button>
                  )}
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl flex items-center justify-center border border-gray-100 max-h-96 overflow-auto">
                  <canvas ref={resizerCanvasRef} className="hidden" />
                  {resizedImage ? (
                    <img src={resizedImage} alt="Resized output" className="max-w-full max-h-80 rounded-xl object-contain shadow-sm" />
                  ) : (
                    <img src={resizerImage} alt="Original uploaded" className="max-w-full max-h-80 rounded-xl object-contain opacity-60" />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      );

    case "profile-picture-cropper":
      return (
        <div id="wa-pfp-cropper-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Crop className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">WhatsApp Profile Picture Cropper</h2>
              <p className="text-sm text-gray-500">Crop your photos into a perfect 1:1 square for WhatsApp profiles.</p>
            </div>
          </div>

          <div className="space-y-5">
            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 hover:bg-gray-50/50 transition-all text-center">
              <input
                type="file"
                accept="image/*"
                onChange={handleCropImageUpload}
                id="cropper-file-upload"
                className="hidden"
              />
              <label htmlFor="cropper-file-upload" className="cursor-pointer space-y-2 block">
                <Crop className="w-10 h-10 text-gray-400 mx-auto" />
                <span className="block text-sm font-semibold text-gray-600">Choose Profile Photo</span>
                <span className="block text-xs text-gray-400">Square cropped offline</span>
              </label>
            </div>

            {cropImage && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Crop Size</label>
                    <input
                      type="range"
                      min={50}
                      max={400}
                      value={cropSize}
                      onChange={(e) => setCropSize(Number(e.target.value))}
                      className="w-full accent-emerald-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Offset X</label>
                      <input
                        type="number"
                        value={cropX}
                        onChange={(e) => setCropX(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Offset Y</label>
                      <input
                        type="number"
                        value={cropY}
                        onChange={(e) => setCropY(Number(e.target.value))}
                        className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
                      />
                    </div>
                  </div>

                  <button
                    onClick={processCrop}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-sm transition-all"
                  >
                    Apply Square Crop
                  </button>

                  {croppedImage && (
                    <a
                      href={croppedImage}
                      download="whatsapp_pfp.png"
                      className="block w-full py-3 text-center bg-gray-900 hover:bg-black text-white font-semibold rounded-xl shadow-sm transition-all"
                    >
                      Download Square Photo
                    </a>
                  )}
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl flex flex-col items-center justify-center border border-gray-100">
                  <canvas ref={cropCanvasRef} className="hidden" />
                  {croppedImage ? (
                    <div className="text-center space-y-2">
                      <img src={croppedImage} alt="Cropped output" className="w-56 h-56 rounded-full border-4 border-white shadow-md" />
                      <span className="block text-xs font-bold text-gray-400 uppercase tracking-wide">PFP Circular Preview</span>
                    </div>
                  ) : (
                    <img src={cropImage} alt="Original crop" className="max-w-full max-h-60 rounded-xl object-contain opacity-70" />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      );

    case "country-code":
      return (
        <div id="wa-country-finder-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Country Calling Code Finder</h2>
              <p className="text-sm text-gray-500">Quickly search and find calling codes for countries around the globe.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search country name or code..."
                value={countrySearch}
                onChange={(e) => setCountrySearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-96 overflow-y-auto pr-1">
              {filteredCountries.map((country, idx) => (
                <div
                  key={idx}
                  onClick={() => triggerCopy(country.code, `country-${idx}`)}
                  className="p-4 bg-gray-50 hover:bg-emerald-50/50 hover:border-emerald-200 border border-gray-100 rounded-xl flex items-center justify-between cursor-pointer transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{country.flag}</span>
                    <div>
                      <p className="text-sm font-bold text-gray-800">{country.name}</p>
                      <p className="text-xs font-semibold text-gray-400">{country.iso}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-bold text-emerald-600">{country.code}</span>
                    {copied === `country-${idx}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-gray-300" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "phone-formatter":
      return (
        <div id="wa-phone-formatter-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Phone Number Formatter</h2>
              <p className="text-sm text-gray-500">Convert local numbers into correct international & linkable formats.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Input Raw Phone Number</label>
              <input
                type="text"
                value={rawPhone}
                onChange={(e) => setRawPhone(e.target.value)}
                placeholder="e.g. 0712345678 or 254712345678"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 font-semibold focus:outline-none"
              />
            </div>

            <div className="space-y-3 mt-6">
              {[
                { label: "Local Format", val: formattedResults.local },
                { label: "International Format", val: formattedResults.intl },
                { label: "WhatsApp Direct Link", val: formattedResults.link }
              ].map((item, index) => (
                <div key={index} className="p-4 bg-gray-50 border border-gray-100 rounded-xl flex justify-between items-center">
                  <div>
                    <span className="block text-xs font-semibold text-gray-400 mb-1">{item.label}</span>
                    <span className="text-sm font-bold text-gray-800 break-all">{item.val || "Waiting for input..."}</span>
                  </div>
                  {item.val && (
                    <button
                      onClick={() => triggerCopy(item.val, `format-${index}`)}
                      className="p-2 text-gray-400 hover:text-emerald-600 bg-white hover:bg-emerald-50 border border-gray-100 rounded-lg transition-all"
                    >
                      {copied === `format-${index}` ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "character-counter":
      return (
        <div id="wa-char-counter-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">WhatsApp Character Counter</h2>
              <p className="text-sm text-gray-500">Calculate letters, words, and verify against limits (e.g. Bio, Status, Business descriptions).</p>
            </div>
          </div>

          <div className="space-y-4">
            <textarea
              value={waCharInput}
              onChange={(e) => setWaCharInput(e.target.value)}
              placeholder="Paste or type your text here..."
              rows={5}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none"
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Characters", count: waCharInput.length },
                { label: "Words", count: waCharInput.trim() ? waCharInput.trim().split(/\s+/).length : 0 },
                { label: "WhatsApp Bio Left", count: Math.max(0, 139 - waCharInput.length), suffix: "/ 139" },
                { label: "WhatsApp Status Left", count: Math.max(0, 700 - waCharInput.length), suffix: "/ 700" }
              ].map((item, idx) => (
                <div key={idx} className="p-4 bg-gray-50 border border-gray-100 rounded-xl text-center">
                  <span className="block text-xs font-semibold text-gray-400 uppercase mb-1">{item.label}</span>
                  <span className="text-xl font-bold text-gray-800">
                    {item.count}
                    {item.suffix && <span className="text-xs text-gray-400 font-medium"> {item.suffix}</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "emoji-copier":
      return (
        <div id="wa-emoji-copier-tool" className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Smile className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Click to Copy Emoji Grid</h2>
              <p className="text-sm text-gray-500">Instantly search and copy emojis for your messages.</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search emojis..."
                value={emojiSearch}
                onChange={(e) => setEmojiSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-9 gap-3">
              {filteredEmojis.map((emoji, idx) => (
                <div
                  key={idx}
                  onClick={() => triggerCopy(emoji.char, `emoji-${idx}`)}
                  className="p-3 bg-gray-50 hover:bg-emerald-50 border border-gray-100 hover:border-emerald-200 rounded-xl flex flex-col items-center justify-center cursor-pointer relative group transition-all"
                >
                  <span className="text-2xl mb-1">{emoji.char}</span>
                  <span className="text-[10px] text-gray-400 text-center font-medium truncate w-full">{emoji.name}</span>
                  {copied === `emoji-${idx}` && (
                    <div className="absolute inset-0 bg-emerald-600 rounded-xl flex items-center justify-center text-white text-xs font-bold animate-fade-in">
                      Copied!
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="p-6 bg-white rounded-2xl border border-gray-100 text-center">
          <HelpCircle className="w-12 h-12 text-gray-300 mx-auto mb-2" />
          <h3 className="text-lg font-bold text-gray-700">WhatsApp Tool Not Found</h3>
          <p className="text-sm text-gray-500">We are adding more sub-tools daily!</p>
        </div>
      );
  }
};
