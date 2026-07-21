import React, { useState, useMemo, useEffect } from "react";
import { 
  MessageSquare, Type, ShieldAlert, Calculator, Coins, Calendar, Scale, 
  Search, Menu, X, ChevronRight, Star, Sparkles, Send, HelpCircle, 
  TrendingUp, ArrowRight, User, Info, Check, RefreshCw, Sun, Moon, Share2, Copy,
  Wrench, ClipboardList
} from "lucide-react";
import { CATEGORIES, Tool, ToolCategory } from "./types";
import { WhatsAppTools } from "./components/tools/WhatsAppTools";
import { TextTools } from "./components/tools/TextTools";
import { SecurityTools } from "./components/tools/SecurityTools";
import { NumberTools } from "./components/tools/NumberTools";
import { FinanceTools } from "./components/tools/FinanceTools";
import { DateTimeTools } from "./components/tools/DateTimeTools";
import { UnitTools } from "./components/tools/UnitTools";
import { UtilityTools } from "./components/tools/UtilityTools";
import { ChatTools } from "./components/tools/ChatTools";
import { ProductivityTools } from "./components/tools/ProductivityTools";
import { FunTools } from "./components/tools/FunTools";
import { generateWithAI } from "./utils/ai";
import { getSeoContent } from "./utils/seoData";
import { 
  AboutPage, ContactPage, PrivacyPolicyPage, TermsPage, DisclaimerPage, SitemapPage, PageNotFound 
} from "./components/WebsitePages";


// Master List of 70 Sub-Tools requested by the user
const ALL_SUB_TOOLS: Tool[] = [
  // 1. WhatsApp Tools (20 tools)
  { id: "click-to-chat", name: "Click-to-Chat Generator", description: "Generate standard WhatsApp direct links with custom text.", category: "whatsapp" },
  { id: "whatsapp-link", name: "WhatsApp Link Generator", description: "Create pre-filled wa.me links with custom Swahili/Sheng tags.", category: "whatsapp" },
  { id: "qr-code", name: "QR Code Generator", description: "Generate a scan-to-chat QR code for business marketing.", category: "whatsapp" },
  { id: "group-name", name: "Group Name Generator", description: "AI-suggested catchy group names based on Swahili/Sheng vibes.", category: "whatsapp", isAiPowered: true },
  { id: "bio", name: "Bio Generator", description: "AI WhatsApp bio generator: Sheng, professional, humorous, aesthetic.", category: "whatsapp", isAiPowered: true },
  { id: "status", name: "Status Generator", description: "AI status creator for inspiration, quotes, or corporate updates.", category: "whatsapp", isAiPowered: true },
  { id: "fancy-text", name: "Fancy Text Generator", description: "Generate cool unicode styles like cursive, gothic, or bubble fonts.", category: "whatsapp" },
  { id: "bold-text", name: "Bold Text Generator", description: "Instantly create bold WhatsApp markdown (*text*) and unicode text.", category: "whatsapp" },
  { id: "italic-text", name: "Italic Text Generator", description: "Instantly style italic WhatsApp markup (_text_) and unicode text.", category: "whatsapp" },
  { id: "strikethrough-text", name: "Strikethrough Text Generator", description: "Instantly style strikethrough WhatsApp markup (~text~) and unicode strikethroughs.", category: "whatsapp" },
  { id: "sticker-maker", name: "Sticker Maker", description: "Design circular emoji stickers with custom text, labels, and badges.", category: "whatsapp" },
  { id: "image-resizer", name: "Image Resizer", description: "Fast client-side image canvas dimensions scaling helper.", category: "whatsapp" },
  { id: "profile-picture-cropper", name: "Profile Picture Cropper", description: "Crop photos into 1:1 squares perfectly optimized for WhatsApp profile pics.", category: "whatsapp" },
  { id: "auto-reply", name: "Auto Reply Generator", description: "AI automated replies for business listings, M-Pesa tags, or away messages.", category: "whatsapp", isAiPowered: true },
  { id: "greeting-message", name: "Greeting Message Generator", description: "AI custom greetings for customer onboarding, holidays, or business chats.", category: "whatsapp", isAiPowered: true },
  { id: "country-code", name: "Country Code Finder", description: "Search for country calling codes globally (e.g. Kenya +254).", category: "whatsapp" },
  { id: "phone-formatter", name: "Phone Number Formatter", description: "Format standard local numbers into standardized international link forms.", category: "whatsapp" },
  { id: "character-counter", name: "Character Counter", description: "Verify text length against bio (139 chars) and status limits.", category: "whatsapp" },
  { id: "emoji-copier", name: "Emoji Copier", description: "A searchable grid of trending WhatsApp emojis to copy in one click.", category: "whatsapp" },
  { id: "message-template", name: "Message Template Generator", description: "AI message templates with pre-placed fields for receipts or invitations.", category: "whatsapp", isAiPowered: true },

  // 2. Text Tools (10 tools)
  { id: "word-counter", name: "Word Counter", description: "Word, letter, sentence, and paragraph counter with metrics.", category: "text" },
  { id: "text-character-counter", name: "Text Character Counter", description: "Character counter with option to include or exclude whitespace.", category: "text" },
  { id: "case-converter", name: "Case Converter", description: "UPPERCASE, lowercase, sentence Case, Title Case, camelCase, kebab-case.", category: "text" },
  { id: "remove-extra-spaces", name: "Remove Extra Spaces", description: "Strip trailings, double spaces, and redundant carriage returns.", category: "text" },
  { id: "text-sorter", name: "Text Sorter", description: "Sort line lists alphabetically, in reverse, or by character length.", category: "text" },
  { id: "duplicate-line-remover", name: "Duplicate Line Remover", description: "Filter out recurring text rows instantly.", category: "text" },
  { id: "line-counter", name: "Line Counter", description: "Count empty and filled text lines in long datasets.", category: "text" },
  { id: "paragraph-counter", name: "Paragraph Counter", description: "Check total distinct paragraph blocks in editorial text.", category: "text" },
  { id: "reading-time-calculator", name: "Reading Time Calculator", description: "Calculate standard time span needed to read your text.", category: "text" },
  { id: "reverse-text", name: "Reverse Text", description: "Instantly flip letter orders or word sequences in your paragraph.", category: "text" },

  // 3. Password & Security (10 tools)
  { id: "password-generator", name: "Password Generator", description: "Generate ultra-secure customizable alpha-numeric passwords.", category: "security" },
  { id: "password-strength-checker", name: "Password Strength Checker", description: "Entropy calculator with visual strength scores and feedback.", category: "security" },
  { id: "random-string-generator", name: "Random String Generator", description: "Generate bulk random strings with custom prefixes/suffixes.", category: "security" },
  { id: "uuid-generator", name: "UUID Generator", description: "Generate bulk RFC4122 v4 GUID/UUID values.", category: "security" },
  { id: "md5-generator", name: "MD5 Generator", description: "Offline MD5 cryptographic hash calculator.", category: "security" },
  { id: "sha256-generator", name: "SHA256 Generator", description: "Generate secure SHA-256 hashes using browser WebCrypto.", category: "security" },
  { id: "base64-encoder", name: "Base64 Encoder", description: "Encode human text into safe Base64 string formats.", category: "security" },
  { id: "base64-decoder", name: "Base64 Decoder", description: "Decode complex Base64 sequences into readable human text.", category: "security" },
  { id: "url-encoder", name: "URL Encoder", description: "Safe URI component parameter escape utility.", category: "security" },
  { id: "url-decoder", name: "URL Decoder", description: "Decode complex web address query strings into standard values.", category: "security" },

  // 4. Number Tools (10 tools)
  { id: "percentage-calculator", name: "Percentage Calculator", description: "Solve percentage ratios, increases, decreases, or margins.", category: "number" },
  { id: "discount-calculator", name: "Discount Calculator", description: "Solve final sales prices, savings amounts, and discounts.", category: "number" },
  { id: "profit-calculator", name: "Profit Calculator", description: "Calculate markup margins and net profit margins.", category: "number" },
  { id: "loss-calculator", name: "Loss Calculator", description: "Check sales shortfalls and losses.", category: "number" },
  { id: "tip-calculator", name: "Tip Calculator", description: "Split bills and calculate server tips easily across a group.", category: "number" },
  { id: "tax-calculator", name: "Tax Calculator", description: "Perform simple income tax threshold and rate math.", category: "number" },
  { id: "vat-calculator", name: "VAT Calculator", description: "Calculate Kenya standard 16% VAT (inclusive and exclusive values).", category: "number" },
  { id: "gst-calculator", name: "GST Calculator", description: "Goods & Services Tax rate modifier and calculator.", category: "number" },
  { id: "loan-calculator", name: "Loan Calculator", description: "Simple principal interest calculator for small business loans.", category: "number" },
  { id: "emi-calculator", name: "EMI Calculator", description: "Equated Monthly Installments solver with duration metrics.", category: "number" },

  // 5. Finance (10 tools)
  { id: "compound-interest", name: "Compound Interest Calculator", description: "Solve compounding future values with regular deposits.", category: "finance" },
  { id: "simple-interest", name: "Simple Interest Calculator", description: "Solve flat annual simple interest values.", category: "finance" },
  { id: "investment-calculator", name: "Investment Calculator", description: "Predict future returns on mutual funds, bonds, or local chamas.", category: "finance" },
  { id: "savings-calculator", name: "Savings Calculator", description: "Goal-oriented compound interest reverse planner.", category: "finance" },
  { id: "mortgage-calculator", name: "Mortgage Calculator", description: "Property loan planner with customizable downpayments.", category: "finance" },
  { id: "currency-converter", name: "Currency Converter", description: "Real-time simulated KES exchange rates for major trade pairs (USD, EUR, GBP).", category: "finance" },
  { id: "inflation-calculator", name: "Inflation Calculator", description: "Predict loss of buying power over years at average annual inflation rates.", category: "finance" },
  { id: "salary-calculator", name: "Salary Calculator (PAYE/SHIF)", description: "Genuine Gross to Net calculator under Kenyan PAYE tax & SHIF medical rules.", category: "finance" },
  { id: "commission-calculator", name: "Commission Calculator", description: "Calculate tier bonus payouts and percentage based sales commissions.", category: "finance" },
  { id: "budget-calculator", name: "Budget Calculator", description: "Quick monthly budget organizer with 50/30/20 auto-splits.", category: "finance" },

  // 6. Date & Time (10 tools)
  { id: "age-calculator", name: "Age Calculator", description: "Calculate exact age down to hours, with birthday countdowns.", category: "datetime" },
  { id: "date-difference-calculator", name: "Date Difference Calculator", description: "Solve dates interval lengths in total weeks or days.", category: "datetime" },
  { id: "days-between-dates", name: "Days Between Dates", description: "Accurate calendar spans solver.", category: "datetime" },
  { id: "week-number-calculator", name: "Week Number Calculator", description: "Find ISO week index values for any date.", category: "datetime" },
  { id: "leap-year-checker", name: "Leap Year Checker", description: "Input calendar years to check leap status and view surrounding years.", category: "datetime" },
  { id: "time-duration-calculator", name: "Time Duration Calculator", description: "Calculate time spans between hours (e.g. 08:30 to 17:15).", category: "datetime" },
  { id: "time-zone-converter", name: "Time Zone Converter", description: "Check real-time clock translations relative to EAT (Nairobi, Kenya).", category: "datetime" },
  { id: "countdown-timer", name: "Countdown Timer", description: "Interactive countdown alert timer for task planning.", category: "datetime" },
  { id: "stopwatch", name: "Stopwatch", description: "Millisecond stopwatch with split lap recorders.", category: "datetime" },
  { id: "calendar-generator", name: "Calendar Generator", description: "Interactive month grids highlighting standard Kenyan holidays.", category: "datetime" },

  // 7. Unit Conversion (10 tools)
  { id: "length-converter", name: "Length Converter", description: "Quick conversions for metric length (m, cm, km) and imperial length.", category: "unit" },
  { id: "weight-converter", name: "Weight Converter", description: "Quick mass conversions (mg, g, kg, lb, oz, stone).", category: "unit" },
  { id: "temperature-converter", name: "Temperature Converter", description: "Celsius, Fahrenheit, and Kelvin temperature converter.", category: "unit" },
  { id: "area-converter", name: "Area Converter", description: "Convert standard land measurements: sq meters, hectares, acres.", category: "unit" },
  { id: "volume-converter", name: "Volume Converter", description: "Convert liquids: ml, liters, gallons, cups.", category: "unit" },
  { id: "speed-converter", name: "Speed Converter", description: "Conversions for speed units (m/s, km/h, mph, knots).", category: "unit" },
  { id: "pressure-converter", name: "Pressure Converter", description: "Conversions for physical pressure (Pa, bar, psi, atm).", category: "unit" },
  { id: "energy-converter", name: "Energy Converter", description: "Metric and scientific work metrics (Joules, Calories, kWh).", category: "unit" },
  { id: "fuel-economy-converter", name: "Fuel Economy Converter", description: "L/100km to MPG vehicle performance converter.", category: "unit" },
  { id: "data-storage-converter", name: "Data Storage Converter", description: "Conversions for digital bytes storage sizes (Bytes, KB, MB, GB, TB, PB).", category: "unit" },

  // 8. Utility Tools (10 tools)
  { id: "intl-phone-formatter", name: "International Phone Formatter", description: "Format standard local numbers into standardized international link forms.", category: "utility" },
  { id: "country-code-finder", name: "Country Code Finder", description: "Search for country calling codes globally (e.g. Kenya +254).", category: "utility" },
  { id: "phone-validator", name: "Phone Number Validator", description: "Validate phone number format and length guidelines for Kenyan telcos.", category: "utility" },
  { id: "random-contact", name: "Random Contact Generator", description: "Generate random, realistic contact list details for software testing.", category: "utility" },
  { id: "duplicate-number-remover", name: "Duplicate Number Remover", description: "Filter out redundant, recurring mobile phone listings.", category: "utility" },
  { id: "csv-formatter", name: "CSV Contact Formatter", description: "Reformat a raw list of names and numbers into standard Google/Outlook CSV import layouts.", category: "utility" },
  { id: "contact-cleaner", name: "Contact List Cleaner", description: "Extract and clean valid mobile numbers from messy texts or emails.", category: "utility" },
  { id: "tz-message-planner", name: "Time Zone Message Planner", description: "Convert local EAT scheduling times to standard client time zones.", category: "utility" },
  { id: "date-calculator-util", name: "Date Calculator", description: "Add or subtract days, weeks, and months from any calendar date.", category: "utility" },
  { id: "char-counter-util", name: "Character Counter", description: "Count characters, words, sentences, and lines in raw strings.", category: "utility" },

  // 9. Chat Tools (10 tools)
  { id: "conv-starter", name: "Random Conversation Starter", description: "Generate highly engaging, AI-powered conversation starters or chat triggers.", category: "chat", isAiPowered: true },
  { id: "pickup-line", name: "Pickup Line Generator", description: "Generate funny, cheesy, or clever local Sheng and English pickup lines.", category: "chat", isAiPowered: true },
  { id: "apology-msg", name: "Apology Message Generator", description: "Draft sincere, customized, and culturally resonant apology notes.", category: "chat", isAiPowered: true },
  { id: "congrats-msg", name: "Congratulations Message Generator", description: "Create creative milestone congratulation notes for friends and family.", category: "chat", isAiPowered: true },
  { id: "anniversary-msg", name: "Anniversary Message Generator", description: "Create tailored, heartfelt anniversary messages and card greetings.", category: "chat", isAiPowered: true },
  { id: "wedding-wishes", name: "Wedding Wishes Generator", description: "Generate elegant, sweet, or witty wedding blessings and speech snippets.", category: "chat", isAiPowered: true },
  { id: "birthday-wishes", name: "Birthday Wishes Generator", description: "Draft unique, warm birthday greetings infused with custom vibes.", category: "chat", isAiPowered: true },
  { id: "condolence-msg", name: "Condolence Message Generator", description: "Formulate compassionate, highly respectful condolence messages and quotes.", category: "chat", isAiPowered: true },
  { id: "friendship-quotes", name: "Friendship Quotes Generator", description: "Generate custom, cute, or sentimental friendship appreciation quotes.", category: "chat", isAiPowered: true },
  { id: "love-letter", name: "Love Letter Generator", description: "AI-powered creative love letter composer with customized emotional depths.", category: "chat", isAiPowered: true },

  // 10. Productivity Tools (10 tools)
  { id: "todo-list", name: "To-Do List Generator", description: "Offline-first todo checklist helper to log tasks and track completions.", category: "productivity" },
  { id: "meeting-reminder", name: "Meeting Reminder Generator", description: "Quickly draft professional meeting reminder notes for chat channels.", category: "productivity" },
  { id: "appt-reminder", name: "Appointment Reminder Generator", description: "Draft client appointment and booking confirmation alerts.", category: "productivity" },
  { id: "daily-planner", name: "Daily Planner", description: "An interactive, hour-by-hour visual itinerary planner with dynamic logs.", category: "productivity" },
  { id: "shopping-list", name: "Shopping List Generator", description: "Interactive shopping itemized list with individual budget calculations.", category: "productivity" },
  { id: "grocery-checklist", name: "Grocery Checklist", description: "A pre-populated, checklist-friendly grocery list generator.", category: "productivity" },
  { id: "habit-tracker", name: "Habit Tracker", description: "Interactive habit log tracker to record and review weekly progress.", category: "productivity" },
  { id: "countdown-timer", name: "Countdown Timer", description: "Set offline-first alarms and work countdowns for session planning.", category: "productivity" },
  { id: "pomodoro-timer", name: "Pomodoro Timer", description: "Standard 25/5 Pomodoro focus timer with interval tracking.", category: "productivity" },
  { id: "note-pad", name: "Note Pad", description: "Simple browser-persistent auto-saving notepad with copy utilities.", category: "productivity" },

  // 11. Fun Tools (10 tools)
  { id: "truth-or-dare", name: "Truth or Dare Generator", description: "Generate funny, offline-friendly truth or dare prompts for couples and parties.", category: "fun" },
  { id: "spin-wheel", name: "Spin the Wheel", description: "Interactive customizable lucky spin-the-wheel with list choices.", category: "fun" },
  { id: "random-number", name: "Random Number Generator", description: "Configurable range bulk random number selector.", category: "fun" },
  { id: "coin-flip", name: "Coin Flip", description: "A simulated coin toss utility with interactive flipping animations.", category: "fun" },
  { id: "dice-roller", name: "Dice Roller", description: "Fling 3D-styled animated dice for board games and random scores.", category: "fun" },
  { id: "lucky-draw", name: "Lucky Draw Picker", description: "Enter list items and select a random winner with visual effects.", category: "fun" },
  { id: "couple-combiner", name: "Couple Name Combiner", description: "Combine two names into funny, catchy portmanteau nicknames.", category: "fun" },
  { id: "password-gen", name: "Password Generator", description: "Instantly create customizable alpha-numeric random passwords.", category: "fun" },
  { id: "qr-scanner", name: "QR Code Scanner (browser-based)", description: "High-contrast browser-native video/image scan utility.", category: "fun" },
  { id: "color-picker", name: "Color Picker", description: "An interactive local canvas palette mixer with hex / rgb outputs.", category: "fun" },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | "dashboard">("dashboard");
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  
  // Custom pages and theme configuration states
  const [activePage, setActivePage] = useState<"app" | "about" | "contact" | "privacy" | "terms" | "disclaimer" | "sitemap" | "404">("app");
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });
  const [copiedLink, setCopiedLink] = useState(false);

  // Sync dark mode setting
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Sync dynamic SEO meta tags and JSON-LD structured schema on tool selection
  useEffect(() => {
    // If we are on a static page, set title accordingly
    if (activePage !== "app") {
      const pageTitles: Record<string, string> = {
        about: "Kenya Tools - Kuhusu Sisi / About Our Mission",
        contact: "Kenya Tools - Wasiliana Nasi / Contact Our Nairobi Team",
        privacy: "Kenya Tools - Sera ya Faragha / Privacy Policy (ODPC Compliant)",
        terms: "Kenya Tools - Vigezo na Masharti / Terms & Conditions",
        disclaimer: "Kenya Tools - Kanusho la Kisheria / Legal Disclaimer",
        sitemap: "Kenya Tools - Ramani ya Tovuti / Full Sitemap (70 utilities)",
        "404": "Kenya Tools - 404 Page Not Found"
      };
      document.title = pageTitles[activePage] || "Kenya Tools - Free Browser Utilities";
      return;
    }

    if (selectedTool) {
      const seo = getSeoContent(selectedTool);
      document.title = seo.title;

      // Update meta description
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement("meta");
        metaDesc.setAttribute("name", "description");
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute("content", seo.metaDescription);

      // Update OG Tags
      let ogTitle = document.querySelector('meta[property="og:title"]');
      if (!ogTitle) {
        ogTitle = document.createElement("meta");
        ogTitle.setAttribute("property", "og:title");
        document.head.appendChild(ogTitle);
      }
      ogTitle.setAttribute("content", seo.title);

      let ogDesc = document.querySelector('meta[property="og:description"]');
      if (!ogDesc) {
        ogDesc = document.createElement("meta");
        ogDesc.setAttribute("property", "og:description");
        document.head.appendChild(ogDesc);
      }
      ogDesc.setAttribute("content", seo.metaDescription);

      let twitterTitle = document.querySelector('meta[name="twitter:title"]');
      if (!twitterTitle) {
        twitterTitle = document.createElement("meta");
        twitterTitle.setAttribute("name", "twitter:title");
        document.head.appendChild(twitterTitle);
      }
      twitterTitle.setAttribute("content", seo.title);

      // Inject JSON-LD Schema
      let script = document.getElementById("jsonld-schema");
      if (script) {
        script.textContent = seo.jsonLd;
      } else {
        script = document.createElement("script");
        script.id = "jsonld-schema";
        script.setAttribute("type", "application/ld+json");
        script.textContent = seo.jsonLd;
        document.head.appendChild(script);
      }
    } else {
      document.title = "Kenya Tools - Free Browser-Native 70 Utilities";
      
      let metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", "Free collection of 70 client-side tools for Kenyan builders. PAYE salary calculators, WhatsApp link builders, security hashers, unit converters, and more.");
      }
      
      const script = document.getElementById("jsonld-schema");
      if (script) {
        script.remove();
      }
    }
  }, [selectedTool, activePage]);

  // Sidebar state (mobile view)
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Search bar state
  const [searchQuery, setSearchQuery] = useState("");

  // AI Assistant Chat Widget State
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiChatQuery, setAiChatQuery] = useState("");
  const [aiChatResponse, setAiChatResponse] = useState<string | null>(null);
  const [aiChatLoading, setAiChatLoading] = useState(false);

  // Filter tools based on query
  const filteredTools = useMemo(() => {
    if (!searchQuery) return [];
    return ALL_SUB_TOOLS.filter(
      tool => 
        tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Find tools in currently selected category
  const categoryTools = useMemo(() => {
    if (selectedCategory === "dashboard") return [];
    return ALL_SUB_TOOLS.filter(tool => tool.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectTool = (tool: Tool) => {
    setSelectedTool(tool);
    setSelectedCategory(tool.category);
    setSearchQuery("");
    setSidebarOpen(false);
    setActivePage("app");
  };

  const handleCategoryClick = (catId: ToolCategory | "dashboard") => {
    setSelectedCategory(catId);
    setSelectedTool(null);
    setSidebarOpen(false);
    setActivePage("app");
  };

  // AI assistant submission
  const handleAiAssistantSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiChatQuery.trim()) return;
    setAiChatLoading(true);
    setAiChatResponse(null);

    const prompt = aiChatQuery;
    const systemInstruction = 
      "You are the Kenya Tools AI Assistant. You are friendly, clever, Swahili-friendly, and speak with vibrant Kenyan flair (using Swahili/Sheng combinations where natural). Answer questions about Kenyan taxes (PAYE, housing levy, SHIF), Swahili translations, bio quotes, and explain how the tools on this website work. Keep it concise, professional, and very helpful.";

    try {
      const result = await generateWithAI(prompt, systemInstruction, 0.75);
      setAiChatResponse(result || "Habari! I am currently taking a small tea break. Ask me again shortly!");
    } catch (err) {
      setAiChatResponse("Sema! It seems we had a small connection hitch. Please verify your network or try again!");
    } finally {
      setAiChatLoading(false);
    }
  };

  // Get matching React component for active tool
  const renderToolComponent = () => {
    if (!selectedTool) return null;

    switch (selectedTool.category) {
      case "whatsapp":
        return <WhatsAppTools toolId={selectedTool.id} />;
      case "text":
        // Since we combined text into a cohesive workspace:
        return <TextTools toolId={selectedTool.id} />;
      case "security":
        return <SecurityTools toolId={selectedTool.id} />;
      case "number":
        return <NumberTools toolId={selectedTool.id} />;
      case "finance":
        return <FinanceTools toolId={selectedTool.id} />;
      case "datetime":
        return <DateTimeTools toolId={selectedTool.id} />;
      case "unit":
        return <UnitTools toolId={selectedTool.id} />;
      case "utility":
        return <UtilityTools toolId={selectedTool.id} />;
      case "chat":
        return <ChatTools toolId={selectedTool.id} />;
      case "productivity":
        return <ProductivityTools toolId={selectedTool.id} />;
      case "fun":
        return <FunTools toolId={selectedTool.id} />;
      default:
        return null;
    }
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "MessageSquare": return <MessageSquare className="w-5 h-5" />;
      case "Type": return <Type className="w-5 h-5" />;
      case "ShieldAlert": return <ShieldAlert className="w-5 h-5" />;
      case "Calculator": return <Calculator className="w-5 h-5" />;
      case "Coins": return <Coins className="w-5 h-5" />;
      case "Calendar": return <Calendar className="w-5 h-5" />;
      case "Scale": return <Scale className="w-5 h-5" />;
      case "Wrench": return <Wrench className="w-5 h-5" />;
      case "MessageSquareText": return <MessageSquare className="w-5 h-5" />;
      case "ClipboardList": return <ClipboardList className="w-5 h-5" />;
      case "Sparkles": return <Sparkles className="w-5 h-5" />;
      default: return <HelpCircle className="w-5 h-5" />;
    }
  };

  return (
    <div id="kenya-tools-app" className={`min-h-screen ${darkMode ? "dark" : ""} bg-slate-100 flex flex-col font-sans text-black p-3 sm:p-5`}>
      
      {/* Header Bar */}
      <header className="bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rounded-2xl sticky top-4 z-40 mb-6 max-w-7xl mx-auto w-full">
        <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 border-2 border-black rounded-lg bg-white hover:bg-gray-50 active:translate-y-0.5 transition-all"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div 
              onClick={() => handleCategoryClick("dashboard")}
              className="flex items-center space-x-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-[#006633] border-2 border-black rounded-xl flex items-center justify-center text-white font-black text-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:scale-105 transition-all">
                K
              </div>
              <div>
                <span className="text-lg font-black text-black group-hover:text-[#006633] transition-all uppercase tracking-tight">Kenya Tools</span>
                <span className="hidden sm:inline-block text-[10px] ml-2 px-2 py-0.5 bg-[#FCD116] border border-black text-black rounded-lg font-bold">AI Hub 🇰🇪</span>
              </div>
            </div>
          </div>

          {/* Core Search Bar */}
          <div className="hidden md:block relative w-80 lg:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-black" />
            <input
              type="text"
              placeholder="Search 70+ utilities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border-2 border-black rounded-xl text-sm focus:outline-none focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold transition-all placeholder-gray-500"
            />
            {searchQuery && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-h-80 overflow-y-auto z-50 p-2">
                {filteredTools.length > 0 ? (
                  filteredTools.map((tool) => (
                    <div
                      key={tool.id}
                      onClick={() => handleSelectTool(tool)}
                      className="p-2.5 hover:bg-gray-50 rounded-lg cursor-pointer flex justify-between items-center group transition-all border border-transparent hover:border-black"
                    >
                      <div>
                        <p className="text-xs font-black text-black uppercase tracking-tight">{tool.name}</p>
                        <p className="text-[10px] text-gray-500 font-bold truncate w-64">{tool.description}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[#006633] transition-all" />
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-500 font-bold p-3 text-center">No tools found matching your query.</p>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 border-2 border-black rounded-xl bg-white hover:bg-gray-50 text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all"
              title="Toggle Dark Mode"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setAiChatOpen(!aiChatOpen)}
              className="bento-btn bg-[#FCD116] hover:bg-[#f3ca05] text-black text-xs font-black px-4 py-2 flex items-center space-x-1.5"
            >
              <Sparkles className="w-4 h-4 animate-bounce" />
              <span className="uppercase tracking-wider">Ask AI Assistant</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Grid Workspace */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto relative items-start">
        
        {/* Sidebar Left Navigation Panel */}
        <aside className={`
          fixed inset-y-0 left-0 bg-white border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] w-64 transform transition-transform duration-200 ease-in-out z-30 lg:sticky lg:top-24 lg:inset-y-auto lg:h-[calc(100vh-120px)] lg:translate-x-0 rounded-2xl mr-6 p-4 h-full lg:min-h-0 shrink-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}>
          <div className="flex flex-col justify-between h-full space-y-4">
            <div className="space-y-1.5 flex flex-col h-full min-h-0 overflow-hidden">
              <button
                onClick={() => handleCategoryClick("dashboard")}
                className={`w-full text-left p-3 rounded-xl text-xs font-black flex items-center space-x-3 border-2 transition-all shrink-0 ${
                  selectedCategory === "dashboard"
                    ? "bg-[#006633] text-white border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    : "bg-white text-black border-transparent hover:border-black hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                }`}
              >
                <TrendingUp className="w-5 h-5 animate-pulse" />
                <span className="shrink-0">DASHBOARD HOME</span>
              </button>

              <hr className="border-black border-t-2 my-3 shrink-0" />

              <span className="block text-[10px] font-black text-black uppercase tracking-widest px-3 mb-2 shrink-0">CATEGORY PORTALS</span>

              {/* Scrollable Categories List */}
              <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth pr-1 space-y-1.5 min-h-0 [scrollbar-width:thin] [scrollbar-color:rgba(0,0,0,0.2)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-black/20 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-black/35">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.id)}
                    className={`w-full text-left p-3 rounded-xl text-xs font-black flex items-center justify-between border-2 transition-all shrink-0 ${
                      selectedCategory === cat.id && !selectedTool
                        ? "bg-slate-100 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black"
                        : "bg-white text-black border-transparent hover:border-black hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={selectedCategory === cat.id ? "text-[#006633]" : "text-black"}>
                        {getCategoryIcon(cat.icon)}
                      </span>
                      <span className="uppercase tracking-wider">{cat.name}</span>
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-lg border font-black ${
                      selectedCategory === cat.id && !selectedTool
                        ? "bg-[#FCD116] border-black text-black"
                        : "bg-gray-100 border-black text-black"
                    }`}>
                      {cat.id === "whatsapp" ? 20 : 10}
                    </span>
                  </button>
                ))}
              </div>

              <hr className="border-black border-t-2 my-3 shrink-0" />
              
              <span className="block text-[10px] font-black text-black uppercase tracking-widest px-3 mb-2 shrink-0">QUICK LINKS</span>
              
              <button
                onClick={() => { setActivePage("about"); setSelectedTool(null); setSidebarOpen(false); }}
                className={`w-full text-left p-2.5 rounded-xl text-xs font-black flex items-center space-x-2.5 border-2 transition-all shrink-0 ${
                  activePage === "about"
                    ? "bg-slate-100 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black"
                    : "bg-white text-black border-transparent hover:border-black hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                }`}
              >
                <span>ℹ️</span>
                <span>ABOUT US</span>
              </button>

              <button
                onClick={() => { setActivePage("contact"); setSelectedTool(null); setSidebarOpen(false); }}
                className={`w-full text-left p-2.5 rounded-xl text-xs font-black flex items-center space-x-2.5 border-2 transition-all shrink-0 ${
                  activePage === "contact"
                    ? "bg-slate-100 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black"
                    : "bg-white text-black border-transparent hover:border-black hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                }`}
              >
                <span>📞</span>
                <span>CONTACT US</span>
              </button>

              <button
                onClick={() => { setActivePage("sitemap"); setSelectedTool(null); setSidebarOpen(false); }}
                className={`w-full text-left p-2.5 rounded-xl text-xs font-black flex items-center space-x-2.5 border-2 transition-all shrink-0 ${
                  activePage === "sitemap"
                    ? "bg-slate-100 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black"
                    : "bg-white text-black border-transparent hover:border-black hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                }`}
              >
                <span>🗺️</span>
                <span>SITE MAP (70 TOOLS)</span>
              </button>
            </div>

            {/* Bottom Credits or Info */}
            <div className="p-3.5 bg-white border-2 border-black rounded-xl space-y-2 text-[11px] text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] shrink-0">
              <p className="font-black text-black flex items-center space-x-1 uppercase tracking-tight">
                <Info className="w-4 h-4 text-[#BB0000]" />
                <span>About Kenya Tools</span>
              </p>
              <p className="leading-relaxed font-bold">All-in-one utility kit engineered with Swahili linguistic templates & Kenyan PAYE paycheck systems.</p>
            </div>
          </div>
        </aside>

        {/* Content Viewport */}
        <main className="flex-1 min-w-0">
          {/* Mobile Search Bar */}
          <div className="md:hidden mb-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black" />
            <input
              type="text"
              placeholder="Search 70+ utilities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border-2 border-black rounded-xl text-sm focus:outline-none focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold placeholder-gray-500"
            />
            {searchQuery && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-h-60 overflow-y-auto z-50 p-2">
                {filteredTools.map((tool) => (
                  <div
                    key={tool.id}
                    onClick={() => handleSelectTool(tool)}
                    className="p-2 hover:bg-gray-50 rounded-lg cursor-pointer text-xs font-black text-black uppercase tracking-tight"
                  >
                    {tool.name}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Layout Selection */}
          {activePage !== "app" ? (
            activePage === "about" ? <AboutPage onGoHome={() => handleCategoryClick("dashboard")} /> :
            activePage === "contact" ? <ContactPage onGoHome={() => handleCategoryClick("dashboard")} /> :
            activePage === "privacy" ? <PrivacyPolicyPage onGoHome={() => handleCategoryClick("dashboard")} /> :
            activePage === "terms" ? <TermsPage onGoHome={() => handleCategoryClick("dashboard")} /> :
            activePage === "disclaimer" ? <DisclaimerPage onGoHome={() => handleCategoryClick("dashboard")} /> :
            activePage === "sitemap" ? (
              <SitemapPage 
                onGoHome={() => handleCategoryClick("dashboard")} 
                onSelectTool={handleSelectTool} 
                allTools={ALL_SUB_TOOLS} 
              />
            ) : (
              <PageNotFound onGoHome={() => handleCategoryClick("dashboard")} />
            )
          ) : selectedCategory === "dashboard" ? (
            <div className="space-y-8 animate-fade-in">
              
              {/* Hero Banner card */}
              <div className="bento-card bg-[#006633] text-white p-6 sm:p-8 relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                <div className="relative max-w-xl space-y-4">
                  <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-[#FCD116] border-2 border-black text-black rounded-lg text-[10px] font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <Sparkles className="w-3.5 h-3.5 text-[#BB0000]" />
                    <span>Now with Gemini AI</span>
                  </div>
                  <h1 className="text-4xl sm:text-5xl font-black leading-none uppercase tracking-tight text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">Kenya Tools</h1>
                  <p className="text-sm text-gray-100 leading-relaxed font-bold">
                    The absolute ultimate collection of 70 interactive utilities customized for Kenyan techies, businesses, and content writers.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4 text-xs font-black text-white">
                    <div className="flex items-center space-x-2 bg-black/35 px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <span className="w-2 h-2 bg-[#FCD116] rounded-full animate-ping" />
                      <span>7 Categories</span>
                    </div>
                    <div className="flex items-center space-x-2 bg-black/35 px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                      <span className="w-2 h-2 bg-[#BB0000] rounded-full" />
                      <span>70 Highly-Polished Tools</span>
                    </div>
                  </div>
                </div>
                <div className="hidden md:flex flex-col items-center justify-center bento-card bg-[#FCD116] p-4 text-center shrink-0 w-44 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-105 transition-all">
                  <span className="text-4xl">🇰🇪</span>
                  <span className="text-xs font-black uppercase tracking-wider mt-1 text-black">Built For Kenya</span>
                  <span className="text-[9px] font-black text-[#BB0000] uppercase mt-0.5">Sheng & Swahili</span>
                </div>
              </div>

              {/* Category Grid Section */}
              <div className="space-y-4">
                <h2 className="text-lg font-black text-black uppercase tracking-wider flex items-center space-x-2">
                  <span className="bg-[#006633] w-3 h-6 border-2 border-black inline-block"></span>
                  <span>Explore Category Portals</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {CATEGORIES.map((cat) => (
                    <div
                      key={cat.id}
                      onClick={() => handleCategoryClick(cat.id)}
                      className="bento-card bento-card-interactive p-5 cursor-pointer flex flex-col justify-between space-y-4 group bg-white"
                    >
                      <div className="space-y-3">
                        <div className={`w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                          cat.id === "whatsapp" ? "bg-[#006633]" :
                          cat.id === "text" ? "bg-[#BB0000]" :
                          cat.id === "security" ? "bg-black" :
                          cat.id === "number" ? "bg-[#FCD116] text-black" :
                          cat.id === "finance" ? "bg-[#006633]" :
                          cat.id === "datetime" ? "bg-[#BB0000]" :
                          "bg-black"
                        }`}>
                          {getCategoryIcon(cat.icon)}
                        </div>
                        <h3 className="text-lg font-black text-black group-hover:text-[#006633] transition-all uppercase tracking-tight">{cat.name}</h3>
                        <p className="text-xs text-gray-600 font-bold leading-relaxed">{cat.description}</p>
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider pt-2 border-t border-dashed border-gray-300">
                        <span className="text-gray-500">{cat.id === "whatsapp" ? "20 utilities" : "10 utilities"}</span>
                        <div className="flex items-center space-x-1 text-black group-hover:text-[#006633] transition-all">
                          <span>Enter</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Featured Tools & Highlights */}
              <div className="space-y-4">
                <h2 className="text-lg font-black text-black uppercase tracking-wider flex items-center space-x-2">
                  <span className="bg-[#BB0000] w-3 h-6 border-2 border-black inline-block"></span>
                  <span>Featured Handpicked Utilities</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { id: "salary-calculator", name: "Salary Calculator (PAYE/SHIF)", desc: "Solve genuine Gross to Net payouts with local Kenyan statutory brackets.", cat: "finance", badge: "bg-[#006633] text-white" },
                    { id: "click-to-chat", name: "WhatsApp Link & Click-to-Chat", desc: "Instantly create copyable wa.me links with customized messages.", cat: "whatsapp", badge: "bg-[#FCD116] text-black" },
                    { id: "sticker-maker", name: "Sticker Maker Studio", desc: "Design creative transparent PNG and WEBP emoji stickers offline.", cat: "whatsapp", badge: "bg-[#BB0000] text-white" },
                    { id: "password-strength-checker", name: "Password Strength Checker", desc: "Test raw entropy and safety thresholds of your personal keys.", cat: "security", badge: "bg-black text-white" }
                  ].map((feat) => {
                    const fullTool = ALL_SUB_TOOLS.find(t => t.id === feat.id);
                    return (
                      <div
                        key={feat.id}
                        onClick={() => fullTool && handleSelectTool(fullTool)}
                        className="bento-card bento-card-interactive p-4 cursor-pointer flex items-start space-x-4 bg-white"
                      >
                        <div className={`p-3 rounded-xl border-2 border-black shrink-0 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] ${feat.badge}`}>
                          {feat.cat === "finance" ? <Coins className="w-5 h-5" /> : feat.cat === "whatsapp" ? <MessageSquare className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
                        </div>
                        <div>
                          <h4 className="font-black text-sm text-black uppercase tracking-tight">{feat.name}</h4>
                          <p className="text-xs text-gray-600 font-bold mt-1 leading-relaxed">{feat.desc}</p>
                          <span className="inline-block text-[9px] font-black uppercase tracking-wider border border-black rounded px-1.5 py-0.5 bg-white text-black mt-2">
                            {feat.cat}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Popular Tools Section */}
              <div className="space-y-4">
                <h2 className="text-lg font-black text-black uppercase tracking-wider flex items-center space-x-2">
                  <span className="bg-[#006633] w-3 h-6 border-2 border-black inline-block"></span>
                  <span>Popular Utilities</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { id: "password-generator", name: "Password Generator", desc: "Instantly create ultra-secure passwords.", cat: "security" },
                    { id: "percentage-calculator", name: "Percentage Solver", desc: "Easy financial and ratio calculations.", cat: "number" },
                    { id: "word-counter", name: "Word Counter Studio", desc: "Count words, spaces, lines in real time.", cat: "text" },
                    { id: "currency-converter", name: "Currency Converter", desc: "Simulated real-time KES trade pairs.", cat: "finance" }
                  ].map((pop) => {
                    const fullTool = ALL_SUB_TOOLS.find(t => t.id === pop.id);
                    return (
                      <div
                        key={pop.id}
                        onClick={() => fullTool && handleSelectTool(fullTool)}
                        className="bento-card bento-card-interactive p-4 cursor-pointer bg-white flex flex-col justify-between hover:scale-105 transition-all text-left"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[9px] font-black uppercase tracking-wider border border-black bg-slate-100 rounded px-1.5 py-0.5 text-black">
                              {pop.cat}
                            </span>
                            <span className="text-[#006633] text-xs font-bold">★ Popular</span>
                          </div>
                          <h4 className="font-black text-xs text-black uppercase tracking-tight leading-snug">{pop.name}</h4>
                          <p className="text-[10px] text-gray-500 font-bold mt-1 leading-snug">{pop.desc}</p>
                        </div>
                        <span className="text-[9px] font-black uppercase text-[#006633] mt-3 block">Launch &rarr;</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Trending Tools Section */}
              <div className="space-y-4">
                <h2 className="text-lg font-black text-black uppercase tracking-wider flex items-center space-x-2">
                  <span className="bg-[#FCD116] w-3 h-6 border-2 border-black inline-block"></span>
                  <span>Trending Utilities</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { id: "status-generator", name: "AI Status Creator", desc: "Create catchy bios & statuses with AI.", cat: "whatsapp" },
                    { id: "age-calculator", name: "Age & Birthday Clock", desc: "Exact ages down to hours & countdowns.", cat: "datetime" },
                    { id: "length-converter", name: "Length Converter", desc: "Metric and imperial scale helper.", cat: "unit" },
                    { id: "qr-code", name: "Scan-to-Chat QR", desc: "Generate custom contact QR graphics.", cat: "whatsapp" }
                  ].map((trend) => {
                    const fullTool = ALL_SUB_TOOLS.find(t => t.id === trend.id);
                    return (
                      <div
                        key={trend.id}
                        onClick={() => fullTool && handleSelectTool(fullTool)}
                        className="bento-card bento-card-interactive p-4 cursor-pointer bg-white flex flex-col justify-between hover:scale-105 transition-all text-left"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <span className="text-[9px] font-black uppercase tracking-wider border border-black bg-slate-100 rounded px-1.5 py-0.5 text-black">
                              {trend.cat}
                            </span>
                            <span className="text-[#BB0000] text-xs font-bold">⚡ Trending</span>
                          </div>
                          <h4 className="font-black text-xs text-black uppercase tracking-tight leading-snug">{trend.name}</h4>
                          <p className="text-[10px] text-gray-500 font-bold mt-1 leading-snug">{trend.desc}</p>
                        </div>
                        <span className="text-[9px] font-black uppercase text-[#006633] mt-3 block">Launch &rarr;</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Monetization Ad Placement */}
              <div className="bg-slate-50 border-2 border-dashed border-gray-400 rounded-xl p-4 text-center my-6">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Responsive Display Ad Placeholder</span>
                <div className="h-20 flex items-center justify-center text-xs font-bold text-gray-500">
                  Sponsor banners from trusted Kenyan financial & telecom services. Ad space remains responsive and non-intrusive.
                </div>
              </div>

            </div>
          ) : (
            // Category or specific active tool view
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center space-x-2 text-xs font-black text-black uppercase tracking-wider">
                    <span className="cursor-pointer hover:text-[#006633] underline" onClick={() => handleCategoryClick("dashboard")}>HOME</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span className="cursor-pointer hover:text-[#006633] underline" onClick={() => handleCategoryClick(selectedCategory)}>{CATEGORIES.find(c => c.id === selectedCategory)?.name?.toUpperCase()}</span>
                    {selectedTool && (
                      <>
                        <ChevronRight className="w-3.5 h-3.5" />
                        <span className="text-[#006633]">{selectedTool.name?.toUpperCase()}</span>
                      </>
                    )}
                  </div>
                  <h1 className="text-3xl font-black text-black mt-1 uppercase tracking-tight">
                    {selectedTool ? selectedTool.name : CATEGORIES.find(c => c.id === selectedCategory)?.name}
                  </h1>
                </div>

                {/* Return/View toggle */}
                {selectedTool && (
                  <button
                    onClick={() => setSelectedTool(null)}
                    className="bento-btn bg-white hover:bg-gray-50 text-black px-4 py-1.5 text-xs uppercase"
                  >
                    Back to portal
                  </button>
                )}
              </div>

              {selectedTool ? (
                // Active Interactive Tool Panel with dynamic SEO Content
                <div className="space-y-6">
                  {renderToolComponent()}
                  
                  {/* Visual Divider / Ad Placeholder */}
                  <div className="bg-slate-50 border-2 border-dashed border-gray-400 rounded-xl p-4 text-center">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">In-Article Ad Placeholder</span>
                    <div className="h-14 flex items-center justify-center text-xs font-bold text-gray-500">
                      Advertisement: optimized to display relevant local services.
                    </div>
                  </div>

                  {/* Dynamic SEO, Guides, Examples, FAQs Section */}
                  {(() => {
                    const seo = getSeoContent(selectedTool);
                    // Find up to 3 related tools (excluding current tool)
                    const relatedTools = ALL_SUB_TOOLS
                      .filter(t => t.category === selectedTool.category && t.id !== selectedTool.id)
                      .slice(0, 3);
                    
                    return (
                      <div className="space-y-6">
                        {/* Social Share & Quick Actions Card */}
                        <div className="bento-card p-4 bg-white flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center space-x-2">
                            <span className="p-1.5 bg-[#FCD116] border border-black rounded text-black font-black text-xs">
                              SHARE
                            </span>
                            <span className="text-xs font-black uppercase text-black">Spread the word about this free tool!</span>
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-2">
                            {/* WhatsApp Share */}
                            <a
                              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                                `Check out this free online ${selectedTool.name} on Kenya Tools! It runs 100% locally and securely in your browser: https://kenyatools.com/app/${selectedTool.id}`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bento-btn bg-[#006633] text-white hover:bg-[#005229] px-3 py-1.5 text-[10px] uppercase font-black flex items-center space-x-1"
                            >
                              <span>WhatsApp</span>
                            </a>
                            
                            {/* Twitter Share */}
                            <a
                              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                                `Solve payouts, format links, and cryptograph secure hashes using this free ${selectedTool.name} on Kenya Tools: https://kenyatools.com/app/${selectedTool.id}`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bento-btn bg-[#1DA1F2] text-white hover:bg-[#1a90da] px-3 py-1.5 text-[10px] uppercase font-black flex items-center space-x-1"
                            >
                              <span>Twitter/X</span>
                            </a>

                            {/* Copy Link Button */}
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(`https://kenyatools.com/app/${selectedTool.id}`);
                                setCopiedLink(true);
                                setTimeout(() => setCopiedLink(false), 2000);
                              }}
                              className="bento-btn bg-white hover:bg-gray-50 text-black px-3 py-1.5 text-[10px] uppercase font-black flex items-center space-x-1"
                            >
                              <span>{copiedLink ? "COPIED! ✓" : "COPY LINK"}</span>
                            </button>
                          </div>
                        </div>

                        {/* Complete SEO Text Section */}
                        <div className="bento-card p-6 sm:p-8 bg-white space-y-6 text-left">
                          <div className="border-b-4 border-black pb-4">
                            <h2 className="text-2xl sm:text-3xl font-black uppercase text-black tracking-tight">
                              Ultimate Guide &amp; Expert Manual
                            </h2>
                            <p className="text-xs text-gray-500 font-bold uppercase mt-1">
                              {seo.h1} — Detailed Technical Analysis &amp; Practical Use-cases
                            </p>
                          </div>

                          {/* 500-800 word Educational Guide */}
                          <div className="space-y-4 text-sm font-bold text-black leading-relaxed">
                            {seo.introduction.split("\n\n").map((para, idx) => (
                              <p key={idx}>{para}</p>
                            ))}
                          </div>

                          {/* How to use */}
                          <div className="space-y-3 pt-4 border-t border-gray-200">
                            <h3 className="text-lg font-black uppercase text-black flex items-center space-x-2">
                              <span className="p-1 bg-[#006633] border border-black rounded text-white text-[10px]">✓</span>
                              <span>How to Use step-by-step</span>
                            </h3>
                            <ol className="space-y-2 text-xs font-bold text-black list-decimal list-inside pl-2">
                              {seo.howToUse.map((step, idx) => (
                                <li key={idx} className="leading-relaxed">{step}</li>
                              ))}
                            </ol>
                          </div>

                          {/* Real-Life examples */}
                          <div className="space-y-3 pt-4 border-t border-gray-200">
                            <h3 className="text-lg font-black uppercase text-black flex items-center space-x-2">
                              <span className="p-1 bg-[#BB0000] border border-black rounded text-white text-[10px]">★</span>
                              <span>Real-Life Kenyan Examples</span>
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {seo.examples.map((ex, idx) => (
                                <div key={idx} className="bento-card p-3 bg-slate-50 text-xs text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                  <h4 className="font-black uppercase tracking-tight mb-1 text-[#BB0000]">{ex.title}</h4>
                                  <p className="text-[11px] font-bold text-gray-700 leading-relaxed">{ex.desc}</p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Benefits */}
                          <div className="space-y-3 pt-4 border-t border-gray-200">
                            <h3 className="text-lg font-black uppercase text-black flex items-center space-x-2">
                              <span className="p-1 bg-[#FCD116] border border-black rounded text-black text-[10px]">✓</span>
                              <span>Benefits of this browser-native tool</span>
                            </h3>
                            <ul className="space-y-1.5 text-xs font-bold text-black list-disc list-inside pl-2">
                              {seo.benefits.map((ben, idx) => (
                                <li key={idx} className="leading-relaxed">{ben}</li>
                              ))}
                            </ul>
                          </div>

                          {/* FAQs Section */}
                          <div className="space-y-3 pt-4 border-t border-gray-200">
                            <h3 className="text-lg font-black uppercase text-black flex items-center space-x-2">
                              <span className="p-1 bg-black border border-white rounded text-white text-[10px]">?</span>
                              <span>Frequently Asked Questions (FAQs)</span>
                            </h3>
                            <div className="space-y-3 pl-1">
                              {seo.faqs.map((faq, idx) => (
                                <details key={idx} className="bento-card p-3 bg-slate-50/50 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group">
                                  <summary className="font-black text-xs uppercase text-black flex justify-between items-center select-none">
                                    <span>{faq.q}</span>
                                    <span className="text-xs transition-transform duration-200 group-open:rotate-180 text-gray-500">&darr;</span>
                                  </summary>
                                  <p className="text-xs text-gray-700 font-bold leading-relaxed mt-2 pt-2 border-t border-gray-200 cursor-text">
                                    {faq.a}
                                  </p>
                                </details>
                              ))}
                            </div>
                          </div>

                          {/* Related Tools */}
                          {relatedTools.length > 0 && (
                            <div className="space-y-3 pt-4 border-t border-gray-200">
                              <h3 className="text-lg font-black uppercase text-black">Related Utilities</h3>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                {relatedTools.map((rel) => (
                                  <div
                                    key={rel.id}
                                    onClick={() => handleSelectTool(rel)}
                                    className="bento-card bento-card-interactive p-4 cursor-pointer bg-slate-50 hover:bg-slate-100 flex flex-col justify-between shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-left"
                                  >
                                    <div>
                                      <h4 className="font-black text-xs uppercase tracking-tight text-black line-clamp-1">{rel.name}</h4>
                                      <p className="text-[10px] text-gray-500 font-bold mt-1 leading-snug line-clamp-2">{rel.description}</p>
                                    </div>
                                    <span className="text-[9px] font-black uppercase text-[#006633] mt-3 block">Launch &rarr;</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              ) : (
                // Category sub-tools grid
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryTools.map((tool) => (
                    <div
                      key={tool.id}
                      onClick={() => handleSelectTool(tool)}
                      className="bento-card bento-card-interactive p-5 cursor-pointer flex flex-col justify-between space-y-3 group bg-white"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-black text-sm text-black group-hover:text-[#006633] transition-all uppercase tracking-tight">{tool.name}</h3>
                          {tool.isAiPowered && (
                            <span className="px-2 py-0.5 bg-[#FCD116] border border-black text-black text-[9px] font-black rounded-lg flex items-center space-x-0.5 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] animate-pulse">
                              <Sparkles className="w-2.5 h-2.5 text-[#BB0000]" />
                              <span>AI</span>
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 font-bold leading-relaxed">{tool.description}</p>
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#006633] group-hover:underline">Launch Utility &rarr;</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* Embedded AI Assistant Slider Drawer */}
      {aiChatOpen && (
        <div className="fixed inset-y-0 right-4 top-4 bottom-4 w-80 sm:w-96 bg-white border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-50 flex flex-col justify-between rounded-2xl overflow-hidden">
          <div className="p-4 border-b-[3px] border-black flex justify-between items-center bg-[#006633] text-white">
            <div className="flex items-center space-x-2">
              <div className="p-1 bg-[#FCD116] border border-black rounded text-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                <Sparkles className="w-5 h-5 animate-bounce" />
              </div>
              <div>
                <p className="font-black text-xs uppercase tracking-wider">Kenya Tools Assistant</p>
                <p className="text-[9px] text-gray-200 font-bold">Gemini AI Engine</p>
              </div>
            </div>
            <button 
              onClick={() => setAiChatOpen(false)}
              className="p-1.5 border-2 border-black rounded-lg bg-white text-black hover:bg-gray-100 active:translate-y-0.5 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
            {aiChatResponse ? (
              <div className="space-y-3">
                <div className="bg-white border-2 border-black p-4 rounded-xl text-xs text-black leading-relaxed whitespace-pre-wrap font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  {aiChatResponse}
                </div>
                <button
                  onClick={() => {
                    setAiChatResponse(null);
                    setAiChatQuery("");
                  }}
                  className="w-full py-2 bg-[#FCD116] hover:bg-[#FCD116]/90 border-2 border-black text-black font-black text-xs rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all uppercase tracking-wider"
                >
                  Ask another question
                </button>
              </div>
            ) : aiChatLoading ? (
              <div className="flex flex-col items-center justify-center py-12 space-y-3 text-center">
                <div className="p-3 bg-white border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <RefreshCw className="w-8 h-8 text-[#006633] animate-spin" />
                </div>
                <p className="text-xs font-black text-black animate-pulse">Consulting Kenya Tools AI experts...</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-3.5 bg-white border-2 border-black rounded-xl space-y-2 text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <p className="font-black text-black uppercase tracking-tight">💡 Suggestion Prompts:</p>
                  <ul className="space-y-2 text-black list-disc list-inside font-bold">
                    <li className="cursor-pointer hover:text-[#006633] underline" onClick={() => setAiChatQuery("What are the recent SHIF tax rates in Kenya?")}>SHIF tax rates in Kenya?</li>
                    <li className="cursor-pointer hover:text-[#006633] underline" onClick={() => setAiChatQuery("Give me 5 catchy business slogan ideas in Sheng.")}>5 business slogans in Sheng</li>
                    <li className="cursor-pointer hover:text-[#006633] underline" onClick={() => setAiChatQuery("How do I make a clean WhatsApp greeting template?")}>WhatsApp message templates</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleAiAssistantSubmit} className="p-4 border-t-2 border-black bg-white">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={aiChatQuery}
                onChange={(e) => setAiChatQuery(e.target.value)}
                disabled={aiChatLoading}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 bg-white border-2 border-black rounded-xl text-xs focus:outline-none focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-bold placeholder-gray-500"
              />
              <button
                type="submit"
                disabled={aiChatLoading || !aiChatQuery.trim()}
                className="p-2.5 bg-[#006633] hover:bg-[#00552b] disabled:bg-gray-200 border-2 border-black text-white rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Footer credits */}
      <footer className="bento-card bg-white mt-10 p-6 sm:p-10 text-left text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-7xl mx-auto w-full space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Slogan Column */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#006633] border-2 border-black rounded-lg flex items-center justify-center text-white font-black text-base shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                K
              </div>
              <span className="font-black text-lg uppercase tracking-tight text-black">Kenya Tools</span>
            </div>
            <p className="text-xs text-gray-600 font-bold leading-relaxed">
              Kenya's premier client-side web utility suite. Running 100% locally and securely inside your browser. No databases, no telemetry, no tracking.
            </p>
            <div className="flex items-center space-x-2 text-xs font-black">
              <span className="text-[#006633]">🇰🇪 Nairobi</span>
              <span className="text-gray-300">|</span>
              <span className="text-[#BB0000]">Silicon Savannah</span>
            </div>
          </div>

          {/* Categories Portal Column */}
          <div className="space-y-3">
            <h4 className="font-black text-xs uppercase tracking-wider text-black border-b-2 border-black pb-1">
              Category Portals
            </h4>
            <ul className="space-y-1 text-xs font-bold text-gray-600">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleCategoryClick(cat.id)}
                    className="hover:text-[#006633] hover:underline uppercase text-left transition-all"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handleCategoryClick("dashboard")}
                  className="hover:text-[#006633] hover:underline uppercase text-left transition-all font-black text-black"
                >
                  &larr; HOME DASHBOARD
                </button>
              </li>
            </ul>
          </div>

          {/* Website Pages Column */}
          <div className="space-y-3">
            <h4 className="font-black text-xs uppercase tracking-wider text-black border-b-2 border-black pb-1">
              About &amp; Support
            </h4>
            <ul className="space-y-1 text-xs font-bold text-gray-600">
              <li>
                <button
                  onClick={() => { setActivePage("about"); setSelectedTool(null); setSidebarOpen(false); }}
                  className="hover:text-[#006633] hover:underline uppercase text-left transition-all"
                >
                  Kuhusu Sisi (About)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage("contact"); setSelectedTool(null); setSidebarOpen(false); }}
                  className="hover:text-[#006633] hover:underline uppercase text-left transition-all"
                >
                  Wasiliana Nasi (Contact)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage("sitemap"); setSelectedTool(null); setSidebarOpen(false); }}
                  className="hover:text-[#006633] hover:underline uppercase text-left transition-all"
                >
                  Ramani ya Tovuti (Sitemap)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage("404"); setSelectedTool(null); setSidebarOpen(false); }}
                  className="hover:text-[#006633] hover:underline uppercase text-left transition-all"
                >
                  Test 404 Error Page
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Compliance Column */}
          <div className="space-y-3">
            <h4 className="font-black text-xs uppercase tracking-wider text-black border-b-2 border-black pb-1">
              Legal Compliance
            </h4>
            <ul className="space-y-1 text-xs font-bold text-gray-600">
              <li>
                <button
                  onClick={() => { setActivePage("privacy"); setSelectedTool(null); setSidebarOpen(false); }}
                  className="hover:text-[#006633] hover:underline uppercase text-left transition-all"
                >
                  Privacy Policy (ODPC Compliant)
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage("terms"); setSelectedTool(null); setSidebarOpen(false); }}
                  className="hover:text-[#006633] hover:underline uppercase text-left transition-all"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setActivePage("disclaimer"); setSelectedTool(null); setSidebarOpen(false); }}
                  className="hover:text-[#006633] hover:underline uppercase text-left transition-all"
                >
                  Disclaimer &amp; Liability
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider line */}
        <div className="border-t border-dashed border-gray-300 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-gray-500 uppercase tracking-wide">
          <p>&copy; {new Date().getFullYear()} Kenya Tools. All rights reserved.</p>
          <p className="text-[10px] font-black text-gray-400 text-center md:text-right normal-case max-w-md">
            Disclaimer: Kenya Tools is an independent browser utility platform. Calculators are for informational purposes only. We have no affiliation with any statutory authorities or government organizations.
          </p>
        </div>
      </footer>

    </div>
  );
}
