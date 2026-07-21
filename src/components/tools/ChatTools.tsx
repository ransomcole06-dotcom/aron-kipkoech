import React, { useState, useEffect } from "react";
import { generateWithAI } from "../../utils/ai";
import { 
  Copy, Check, MessageSquare, Sparkles, RefreshCw, 
  Smile, Heart, Calendar, HelpCircle, Gift, User 
} from "lucide-react";

interface ChatToolsProps {
  toolId: string;
}

export const ChatTools: React.FC<ChatToolsProps> = ({ toolId }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>(toolId);
  const [useAI, setUseAI] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [generatedText, setGeneratedText] = useState("");
  const [lang, setLang] = useState<"sheng" | "swahili" | "english">("sheng");

  useEffect(() => {
    setActiveTab(toolId);
    setGeneratedText(""); // Clear on tool change
    setUseAI(false);
  }, [toolId]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Pre-coded Kenyan Local Database (Sheng, Swahili, English) for immediate, offline, zero-latency execution
  const DATABASE: Record<string, Record<"sheng" | "swahili" | "english", string[]>> = {
    "conv-starter": {
      sheng: [
        "Sasa! Niaje, kwani form leo ni gani au unajibandika tu home? 🤷‍♂️",
        "Enyewe leo jua inachoma Nairobi, siri ni baridi gani hivi Westlands au unajipanga aje? ☀️",
        "Wazi mzee! Niambie, ni album gani au ngoma gani mpya inacheza kwa headphone zako sahii? 🎧",
        "Sema boss! Hii wiki imeanza na mbio sana, kwani wiki yako inaenda aje upande huo? 🏃‍♂️",
      ],
      swahili: [
        "Habari yako! Je, leo umepata nafasi ya kupumzika au bado unashughulika na kazi za wiki? 🌸",
        "Mambo vipi! Ni jambo gani la kufurahisha ambalo limekutokea leo ungetaka kushiriki nami? 😊",
        "Hujambo! Ni chakula gani kitamu cha jioni unachotarajia leo? Kuku choma au samaki? 🍗",
        "Salama! Je, una mipango gani ya kusisimua wikendi hii inayokuja? 🚗",
      ],
      english: [
        "Hey! What's the highlight of your day so far? Anything exciting happen? ✨",
        "Hello! If you could travel anywhere in Kenya right now, would you go to Mombasa beaches or Naivasha camping? 🏖️",
        "Hey there! What is one book, show, or podcast you've been absolutely hooked on recently? 📺",
        "Hey! Are you more of a quiet-weekend-at-home person, or do you prefer heading out to explore the city? ☕",
      ]
    },
    "pickup-line": {
      sheng: [
        "Wewe ni kama message ya Safaricom ya 'M-Pesa balance increased'—kila nikikuona moyo wangu unajaa furaha! 💸😍",
        "Kwani wewe ni matatu ya Rongai? Maana speed unayorun kwa akili yangu haina breki kabisa! 🚌💨",
        "Hata kukiwa na jam Thika Road, niko radhi ningoje masaa mia ilimradi tu nikuone ukismile. 🚗❤️",
        "Aki wewe unakaa chapati ya mbao—laini sana na unaniletea hamu kila mda! 🥞✨",
      ],
      swahili: [
        "Je, wewe ni miale ya jua la asubuhi kule Mombasa? Maana unaleta mwangaza na joto tamu maishani mwangu. 🌅❤️",
        "Macho yako yanang'aa kama nyota za anga la usiku kule jangwa la Chalbi. Yananiongoza kwako. 🌌✨",
        "Kama kupenda ni kosa la jinai, basi niko tayari kufungwa jela ya moyo wako milele yote. 🔒💖",
        "Sura yako ni tamu kushinda chai ya asubuhi yenye maziwa na viungo kamili kutoka Kericho. ☕🍁",
      ],
      english: [
        "Are you an M-Pesa transaction confirmation? Because you're exactly what I've been waiting for all day! 📱❤️",
        "Are you Nairobi's skyline at twilight? Because you are absolutely breathtaking. 🏙️✨",
        "Are you a fresh cup of coffee from Java House? Because you keeping me awake and energized all night! ☕🔥",
        "Do you have a map of Nairobi? Because I keep getting lost in your eyes. 🗺️😍",
      ]
    },
    "apology-msg": {
      sheng: [
        "Sema mzee, nakuchezea sorry sana kwa kuchelewa ile meeting. Jam ya huku ilikuwa noma lakini next time nitajipanga mapema! 🚙🙏",
        "Buda wazi, niko chini sana kwa kukukata simu ghafla. Battery ilikuwa imezima kabisa, usijali tuko pamoja! 🔋🔌",
        "Sasa, sorry sana kwa kudeley ile mullah yako ya M-Pesa. Mtandao ulikuwa chini kidogo lakini isharun sahii! 💸🙌",
        "Niaje, pole sana kwa kusahau ile kukuza uliyonituma jana. Nilikuwa nimebanwa na mbio lakini nakurekebishia sahii! 🏃‍♂️⚡",
      ],
      swahili: [
        "Hujambo, naomba radhi kwa dhati kwa kuchelewa kufika kwenye mkutano wetu leo. Trafiki barabarani ilikuwa ngumu sana, tafadhali nakuomba unisamehe. 🚗🙏",
        "Habari yako, naomba radhi kwa kukosa kupokea simu yako hapo awali. Nilikuwa kwenye mkutano muhimu. Natumai tutazungumza hivi punde. 📞🌸",
        "Naomba unisamehe kwa kuchelewa kukutumia malipo yako. Kulitokea hitilafu ya kibenki lakini sasa kila kitu kiko shwari. Asante kwa kusubiri. 💸🤝",
        "Pole sana kwa kutokujibu ujumbe wako kwa wakati unaofaa. Nilikuwa na shughuli nyingi za dharura za kifamilia. 🏡❤️",
      ],
      english: [
        "Hi, I wanted to sincerely apologize for arriving late to our meeting today. The traffic on my route was unexpectedly severe. I appreciate your patience! 🚙🙏",
        "Hey, so sorry for missing your call earlier. My phone was on silent during a work presentation. Let me know when you're free to catch up! 📞✨",
        "Please accept my apologies for the delay in sending over the M-Pesa transfer. I had some network issues, but it has been successfully sent now. Thank you! 💸🙌",
        "Hey, I am really sorry for forgetting about our plans yesterday. I got completely overwhelmed with tasks and lost track of time. Let me make it up to you! ☕❤️",
      ]
    },
    "congrats-msg": {
      sheng: [
        "Hureee! Kongole sana kwa kugraduate buda! Bidii yako imelipa na sasa ni mda wa kula sherehe kubwa! 🎓🎉",
        "Wazi sana! Naskia umepata job mpya—hiyo ni baraka tupu! Sherehe lazima sasa, chapapa kazi mzee! 💼🚀",
        "Congrats sana kwa kapo wangu kwa kupata mtoto mrembo! Mungu awalinde na awape amani kwa hii journey mpya! 👶🍼",
        "Congratulations kwa kupata ile gari mpya! Sasa utatubeba Rongai hadi CBD bila stress ya matatu! 🚗✨",
      ],
      swahili: [
        "Hongera sana kwa kufuzu masomoni! Jitihada zako na usiku mrefu wa kusoma umelipa leo. Mungu abariki hatua zako zijazo! 🎓🎉",
        "Ninakupongeza kwa dhati kwa kupata kazi yako mpya! Huu ni mwanzo mpya wa mafanikio makuu maishani mwako. Kila la heri! 💼🌟",
        "Hongera sana kwa kupata mtoto mchanga! Mungu awajalie furaha, afya njema, na upendo mwingi katika kukuza malaika huyu mdogo. 👶❤️",
        "Hongera kwa ununuzi wa nyumba yenu mpya! Mungu akafanye makazi hayo kuwa kitovu cha baraka, amani, na upendo tele. 🏡🌸",
      ],
      english: [
        "Huge congratulations on your graduation! All your hard work, dedication, and sleepless nights have finally paid off. So proud of you! 🎓🎉",
        "Congratulations on land your new job! This is such a well-deserved milestone, and I know you're going to absolutely crush it. Best of luck! 💼🚀",
        "So thrilled to hear about the arrival of your beautiful baby! Wishing your family endless joy, laughter, and wonderful memories together. 👶❤️",
        "Congratulations on your outstanding promotion! Your consistent leadership and drive are truly inspiring. Here's to even greater heights! 📈✨",
      ]
    },
    "anniversary-msg": {
      sheng: [
        "Happy Anniversary kwetu msupa! Miaka inasonga haraka tukiwa pamoja, bado nakupenda kama siku ya kwanza! ❤️✨",
        "Niaje kapo! Happy Anniversary kwa ndoa yenu ya dhahabu. Enyewe nyinyi ni role model kwa vijana wa leo! 💍🙌",
        "Sema! Hongera kwa kutimiza miaka miwili ya biashara yenu mpya. Mungu azidi kufungua milango ya wateja na faida! 📈💸",
        "Happy Anniversary kwa chama yetu! Miaka mitatu ya kusaidiana na kuweka akiba, tuendelee hivi hivi! 🤝🏡",
      ],
      swahili: [
        "Heri ya miaka ya ndoa kwetu, mpenzi wangu! Miaka yote tuliyoishi pamoja imekuwa ya baraka, furaha na upendo thabiti. Nakupenda sana! ❤️🌹",
        "Heri ya maadhimisho ya ndoa kwenu! Upendo wenu umezidi kuwa imara na kuhamasisha wengi wetu. Mungu azidi kuwabariki na kuwaweka pamoja! 💍✨",
        "Hongera sana kwa kuadhimisha miaka mitano tangu kuanzishwa kwa kampuni yenu. Mafanikio yenu ni dhihirisho la kazi ngumu na maono thabiti! 📈💼",
        "Heri ya siku ya maadhimisho kwa klabu yetu ya kijamii. Ushirikiano wetu na urafiki wetu uwe nguzo ya maendeleo yetu daima. 🤝🌻",
      ],
      english: [
        "Happy Anniversary to my beautiful partner! Every single year with you feels like an incredible adventure. Thank you for being my constant love and support. ❤️✨",
        "Happy Anniversary to an amazing couple! Seeing your love grow year after year is a beautiful reminder of what true partnership looks like. 💍🌟",
        "Congratulations on celebrating your company's 10th anniversary! Wishing your business continued expansion, innovation, and massive success. 📈🏢",
        "Happy Anniversary of our friendship! From late-night tea talks to major life milestones, I am so grateful to have you in my corner. ☕❤️",
      ]
    },
    "wedding-wishes": {
      sheng: [
        "Wazi wazi kapo! Heri njema kwa ndoa yenu mpya leo. Maisha yenu yawe matamu kushinda keki ya harusi yenu! 🎂❤️",
        "Kongole sana kwa kufanya ile harusi kubwa ya kifahari! Mungu awape amani na upendo wa dhati kwa boma yenu! 💍🏡",
        "Sasa tusherehekee urafiki na mapenzi yenu! Muishi maisha marefu yenye afya na furaha tele bila marumbano! 🎉✨",
        "Happy Married Life kwenu! Enyewe mnafanana sana, mmeumbwa mkae pamoja kabisa! 💑💖",
      ],
      swahili: [
        "Ninawatakia maadhimisho mema ya harusi yenu leo! Mungu akaweke nguzo ya upendo, uaminifu, na amani tele katika ndoa yenu mpya. 💍❤️",
        "Hongera kwa dhati kwa kufunga ndoa takatifu! Safari hii ya maisha mliyoianza leo iwe ya baraka zisizo na mwisho na ushirikiano wa dhati. 🤝🌹",
        "Maisha yenu ya ndoa yakajae furaha, uelewano thabiti na kicheko cha watoto wenye afya. Kila la heri mmeingia katika boma lenu! 🏡🍼",
        "Hongera sana kwa wawili waliopendana na kuungana leo kama mwili mmoja. Upendo wenu usishindwe na dhoruba yoyote ile. 💑🌊",
      ],
      english: [
        "Wishing you a lifetime of absolute love, joy, and companionship. May your marriage be filled with shared dreams and beautiful milestones! 💍❤️",
        "Congratulations on your beautiful wedding day! Today is just the beginning of a magnificent lifetime of supporting and loving each other. 🤝✨",
        "May your home be a sanctuary of peace, laughter, and endless warmth. Sending you our warmest congratulations and love! 🏡🌹",
        "Cheers to the newlyweds! You two make a gorgeous couple, and we are so honored to witness the formal start of your forever journey. 🥂💖",
      ]
    },
    "birthday-wishes": {
      sheng: [
        "Happy Birthday buda! Miaka iongezeke kama mullah ya M-Pesa na afya yako ikuwe fiti kushinda zote! 🎂💸",
        "Sasa msupa! Heri ya siku yako ya kuzaliwa! Mungu akubariki kwa urembo na amani tele leo na siku zote! 🎈🌸",
        "Happy Birthday mzee! Leo ni siku yako, sherehe isikose maana urafiki wako ni dhahabu tupu! 🥳🍻",
        "Heri ya siku ya kuzaliwa kwako! Mungu afungue milango ya baraka na ndoto zako zote zitimie mwaka huu! ✨🚀",
      ],
      swahili: [
        "Heri ya siku ya kuzaliwa kwako! Mungu akujalie miaka mingi zaidi yenye afya njema, furaha ya dhati, na baraka zisizo na kifani. 🎂🌟",
        "Siku njema ya kuzaliwa kwako, rafiki yangu mpendwa! Natumai siku hii inakuletea amani ya moyo na tabasamu tele usoni mwako. 🎈❤️",
        "Ninakupongeza kwa kutimiza mwaka mwingine wa baraka! Kila hatua utakayopiga mwaka huu ikalete mafanikio makuu maishani mwako. 🥳📈",
        "Heri ya kuzaliwa! Maisha yako yakajae upendo thabiti wa familia na neema kuu kutoka kwa Mwenyezi Mungu kila uchao. ✨🌹",
      ],
      english: [
        "Wishing you the absolute happiest of birthdays! May this new chapter of your life bring you abundant blessings, physical health, and deep joy. 🎂✨",
        "Happy Birthday to an amazing friend! I hope your day is as bright, warm, and incredible as your heart. Have a fantastic celebration! 🎈❤️",
        "Cheers to another trip around the sun! Wishing you endless success, laughter, and that all your deepest aspirations materialize this year. 🥳🚀",
        "Happy Birthday! May your special day be wrapped in love, framed by joy, and filled with memories that you will cherish for years. ✨🍰",
      ]
    },
    "condolence-msg": {
      sheng: [
        "Pole sana buda kwa kupoteza mtu wako wa karibu. Niko na wewe kwa maombi kwa huu mda mgumu, Mungu awape nguvu! 🕊️🙏",
        "Sema rafiki, nimehuzunika sana kusikia ile habari mbaya. Mungu ailaze roho yake mahali pema peponi. Poleni sana! 💔🕯️",
        "Niko na wewe kwa huu mda wa majonzi sana. Kama kuna form yoyote ya usaidizi unataka, usisite kuniambia mzee. Poleni! 🤝🙏",
        "Pole sana kwa msiba uliowapata nyumbani. Mungu awapatie subira na nguvu za kukabiliana na huu uchungu mkubwa. 🙏🏡",
      ],
      swahili: [
        "Ninawapa mkono wa pole na rambirambi zangu za dhati kwa kuondokewa na mpendwa wenu. Mungu awape nguvu na faraja katika kipindi hiki kigumu. 🕊️🙏",
        "Nimepokea taarifa ya msiba huu kwa masikitiko makubwa sana. Mwenyezi Mungu ailaze roho ya marehemu mahali pema peponi, amina. 🕯️🖤",
        "Poleni sana kwa msiba mkubwa uliowafika nyumbani. Tuko pamoja nanyi katika maombi na mawazo yetu wakati huu wa maombolezo makubwa. 💔🌹",
        "Mwenyezi Mungu awajalie faraja thabiti na kuifuta machozi yenu yote. Marehemu ameacha alama njema ambayo haitasahaulika kamwe. 🙏✨",
      ],
      english: [
        "Please accept my deepest and most sincere condolences for your loss. My thoughts and prayers are with you and your family during this incredibly difficult time. 🕊️🙏",
        "I am deeply saddened to hear about the passing of your loved one. May their soul rest in eternal peace, and may your family find the strength to bear this loss. 🕯️💔",
        "Wishing you peace to bring comfort, courage to face the days ahead, and loving memories to forever hold in your heart. We are here for you. 🤝🌹",
        "My heart goes out to your family in this time of sorrow. They may be gone from our sight, but they will never be gone from our hearts. 🙏✨",
      ]
    },
    "friendship-quotes": {
      sheng: [
        "Marafiki wa kweli ni kama message ya kurequest pesa M-Pesa—hawakuachi ukiwa chini bila kukuokoa! 📱🤝",
        "Urafiki wetu ni kama chai na mkate wa asubuhi—kamwe huwezi kutenganisha mchanganyiko huu tamu! ☕🥞",
        "Buda wazi, asante kwa kuwa na mimi wakati wa kupambana na wakati wa furaha. Wewe ni ndugu kutoka kwa mama mwingine! 🙌❤️",
        "Marafiki huja na kuenda, lakini wewe umekuwa nguzo yangu tangu kitambo. Wazi sana kwa support yako daima! ✨🔥",
      ],
      swahili: [
        "Rafiki wa kweli ni yule anayetembea nawe gizani wakati wengine wote wanatoweka mwangazani. Asante kwa urafiki wako thabiti. 🌟🤝",
        "Urafiki wetu una thamani kubwa kushinda dhahabu safi. Ninashukuru kwa kila tabasamu na ushauri unaonipa rafiki yangu. 💎🌹",
        "Kama vile chuma hunoa chuma kingine, ndivyo urafiki wako thabiti unavyozidi kunifanya kuwa mtu bora kila uchao. 🙏✨",
        "Urafiki wa kweli hauna kikomo cha masafa wala muda. Hata tukiwa mbali, bado tuko pamoja moyoni daima. 📲❤️",
      ],
      english: [
        "A true friend is someone who reaches for your hand and touches your heart. Thank you for being such an irreplaceable light in my life. 🌟🤝",
        "Good friends are like stars in the night sky—you don't always see them, but you know they are absolutely always there for you. 🌌✨",
        "Thank you for being the person who knows my flaws yet stands by my side unconditionally. I am incredibly lucky to call you a friend! 🙌❤️",
        "True friendship multiplies our joys and divides our griefs. Here's to more shared memories, laughs, and adventures together! 🥂💖",
      ]
    }
  };

  // 10. Love Letter Specific Setup
  const [partnerName, setPartnerName] = useState("");
  const [adjective, setAdjective] = useState("beautiful");
  const [favoriteHobby, setFavoriteHobby] = useState("strolling along beach");

  const getLoveLetter = () => {
    const pName = partnerName || "Mpenzi Wangu";
    if (lang === "sheng") {
      return `Sasa ${pName},\n\nNataka kukuambia tu kuwa wewe unakaa fiti sana na unaniletea amani moyoni kila mda tunapoongea. Macho yako yanakaa ${adjective} kushinda miale ya jua kali ya Nairobi, na kila tukifanya ile form yetu ya ${favoriteHobby}, mimi hujiskia niko juu ya mawingu kabisa. Urafiki wako na upendo wako ni baraka kubwa sana kwangu msupa wangu. Wacha tuzidi kupambana pamoja maana tuko na form ya maisha fiti mbele yetu.\n\nWako wa dhati,\nHustler Wako ❤️`;
    } else if (lang === "swahili") {
      return `Mpenzi Wangu wa Thamani ${pName},\n\nUjumbe huu mfupi ni kwa ajili ya kukumbusha jinsi gani moyo wangu unajaa furaha na mapenzi tele kwa ajili yako kila uchao. Tabasamu lako lina sura ${adjective} kuliko maua ya bustani, na hakuna jambo linalonivutia kama kuwa nawe na kushiriki ile shughuli yetu ya ${favoriteHobby}. Wewe ni nguzo yangu ya maisha na nitakuthamini siku zote za kuishi kwangu hapa duniani. Asante kwa kunipenda na kuniletea amani isiyo na mwisho.\n\nWako wa Milele,\nMpenzi Wako wa Dhati 🌹`;
    } else {
      return `Dearest ${pName},\n\nI wanted to take a quiet moment to write you this short note to remind you of how deeply special you are to me. Your presence is so ${adjective} and warm, and some of my absolute favorite memories involve us ${favoriteHobby} together. You bring an incredible amount of joy, light, and clarity into my life. I am so incredibly grateful to have you by my side as my partner and companion.\n\nWith all my love,\nYours Always ❤️`;
    }
  };

  const [customInput, setCustomInput] = useState("");

  const triggerGeneration = async () => {
    if (!useAI) {
      const presets = DATABASE[activeTab]?.[lang] || [getLoveLetter()];
      const index = Math.floor(Math.random() * presets.length);
      setGeneratedText(presets[index]);
      return;
    }

    // AI Generation
    setAiLoading(true);
    setGeneratedText("");

    const titles: Record<string, string> = {
      "conv-starter": "Random Conversation Starter and Icebreaker",
      "pickup-line": "Clever, witty and respectful Pickup Line",
      "apology-msg": "Polite Apology Message",
      "congrats-msg": "Congratulations Message",
      "anniversary-msg": "Anniversary Wishes Message",
      "wedding-wishes": "Wedding Congratulations wishes card",
      "birthday-wishes": "Warm Happy Birthday Wishes",
      "condolence-msg": "Respectful Condolence Message",
      "friendship-quotes": "Inspirational Friendship quote",
      "love-letter": "Romantic and poetic Love Letter"
    };

    let detailPrompt = `Write a ${titles[activeTab] || "message"} in ${lang.toUpperCase()} language. `;
    if (activeTab === "love-letter") {
      detailPrompt += `Target partner name is "${partnerName || "Mpenzi"}". Make it themed around the adjective "${adjective}" and include their favorite hobby of "${favoriteHobby}". `;
    }
    if (customInput.trim()) {
      detailPrompt += `Include these custom details or constraints: "${customInput}". `;
    }
    detailPrompt += `Ensure it sounds extremely authentic, warm, and fits Kenyan cultural contexts (like references to Nairobi, M-Pesa, Kericho tea, local chamas, matatu rides or general warmth). Do not add markdown placeholders like [Your Name], wrap placeholders nicely or output a ready-to-copy, fully completed draft.`;

    const systemPrompt = "You are a creative writer for Kenya Tools. You write highly personalized, beautiful, ready-to-use message cards in Sheng, Swahili, and English depending on user request. Keep it elegant, heartwarming, and completely customized.";

    try {
      const response = await generateWithAI(detailPrompt, systemPrompt, 0.85);
      setGeneratedText(response || "Pole! It seems the AI took a tea break. Try generating again.");
    } catch (err) {
      setGeneratedText("Sema! We had a small hitch reaching our AI models. Please try again or switch to the Local Preset mode for instant, offline generation!");
    } finally {
      setAiLoading(false);
    }
  };

  useEffect(() => {
    triggerGeneration();
  }, [activeTab, lang]);

  return (
    <div className="space-y-6 animate-fade-in text-black dark:text-black">
      {/* Header card */}
      <div className="bento-card bg-gradient-to-r from-pink-500 to-rose-600 p-6 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-black uppercase tracking-widest bg-black/30 px-2 py-1 rounded">
            Suite: Chat &amp; Wishes Generator
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight mt-1.5">
            Local &amp; AI Chat Greetings Generator
          </h1>
          <p className="text-xs text-pink-100 font-bold mt-1 max-w-xl">
            Quickly generate romantic love letters, witty pickup lines, apologies, birthdays, and congratulations cards. Choose local hand-crafted templates or activate Gemini AI!
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center border border-white/10 shadow-inner">
          <MessageSquare className="w-6 h-6 text-white" />
        </div>
      </div>

      {/* Categories / Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { id: "conv-starter", name: "Conv Starter" },
          { id: "pickup-line", name: "Pickup Line" },
          { id: "apology-msg", name: "Apology Msg" },
          { id: "congrats-msg", name: "Congratulations" },
          { id: "anniversary-msg", name: "Anniversary" },
          { id: "wedding-wishes", name: "Wedding Wishes" },
          { id: "birthday-wishes", name: "Birthday Wishes" },
          { id: "condolence-msg", name: "Condolences" },
          { id: "friendship-quotes", name: "Friendship Quotes" },
          { id: "love-letter", name: "Love Letter Creator" },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`p-2.5 rounded-xl border-2 text-[10px] font-black uppercase tracking-tight transition-all text-center ${
              activeTab === tab.id
                ? "bg-rose-500 border-black text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                : "bg-white border-transparent hover:border-black text-black hover:bg-slate-50"
            }`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* Main body split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Left Input card */}
        <div className="md:col-span-6 bento-card p-5 sm:p-6 bg-white space-y-4">
          
          <h2 className="text-sm font-black uppercase border-b-2 border-black pb-2 flex justify-between items-center">
            <span>Configuration Panel</span>
            <span className="text-[10px] text-rose-500 font-extrabold bg-rose-50 px-2 py-0.5 border border-rose-100 rounded">
              Active
            </span>
          </h2>

          {/* Engine Selector */}
          <div className="flex border-2 border-black rounded-xl overflow-hidden text-xs font-black">
            <button
              onClick={() => setUseAI(false)}
              className={`w-full py-2 ${!useAI ? "bg-black text-white" : "bg-white text-black hover:bg-gray-50"}`}
            >
              🚀 INSTANT PRESETS
            </button>
            <button
              onClick={() => setUseAI(true)}
              className={`w-full py-2 flex items-center justify-center space-x-1 ${useAI ? "bg-[#FCD116] text-black" : "bg-white text-black hover:bg-gray-50"}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI WRITER</span>
            </button>
          </div>

          {/* Language selection */}
          <div>
            <label className="block text-xs font-black uppercase mb-1">Select Dialect / Language</label>
            <div className="grid grid-cols-3 gap-2 text-xs font-bold text-center">
              {[
                { id: "sheng", name: "Sheng (Mtaa)" },
                { id: "swahili", name: "Swahili (Sanifu)" },
                { id: "english", name: "English (Formal)" }
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setLang(item.id as any)}
                  className={`py-1.5 border-2 rounded-xl transition-all ${
                    lang === item.id
                      ? "bg-rose-50 border-rose-500 text-rose-700 font-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
                      : "bg-white border-gray-200 text-gray-700 hover:border-black"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic forms depending on selection */}
          {activeTab === "love-letter" && (
            <div className="space-y-3 pt-2 border-t border-gray-100">
              <span className="block text-[10px] font-black uppercase tracking-widest text-gray-400">Love Letter Details</span>
              <div>
                <label className="block text-xs font-black uppercase mb-1">Partner's Name</label>
                <input
                  type="text"
                  value={partnerName}
                  onChange={(e) => setPartnerName(e.target.value)}
                  placeholder="e.g. Joy, Brian"
                  className="w-full p-2 border-2 border-black rounded-xl text-xs font-bold"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-black uppercase mb-1">Tone Adjective</label>
                  <input
                    type="text"
                    value={adjective}
                    onChange={(e) => setAdjective(e.target.value)}
                    placeholder="e.g. romantic, gorgeous"
                    className="w-full p-2 border-2 border-black rounded-xl text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase mb-1">Favorite Activity</label>
                  <input
                    type="text"
                    value={favoriteHobby}
                    onChange={(e) => setFavoriteHobby(e.target.value)}
                    placeholder="e.g. sunset walks, movie dates"
                    className="w-full p-2 border-2 border-black rounded-xl text-xs font-bold"
                  />
                </div>
              </div>
            </div>
          )}

          {useAI && (
            <div className="space-y-2 pt-2 border-t border-gray-100">
              <label className="block text-xs font-black uppercase">Custom Context details (Optional)</label>
              <textarea
                rows={3}
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="e.g. Add details like 'he works as a banker', 'they love eating nyama choma', 'make it funny'..."
                className="w-full p-2.5 border-2 border-black rounded-xl text-xs font-bold"
              />
            </div>
          )}

          <button
            onClick={triggerGeneration}
            disabled={aiLoading}
            className="w-full bento-btn bg-rose-500 hover:bg-rose-600 text-white py-2.5 text-xs font-black uppercase flex items-center justify-center space-x-2"
          >
            {aiLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>AI is compiling draft...</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4" />
                <span>{useAI ? "Write customized AI draft" : "Shuffle random preset"}</span>
              </>
            )}
          </button>

        </div>

        {/* Right Output Card */}
        <div className="md:col-span-6 bento-card p-5 sm:p-6 bg-slate-50 border border-slate-200 flex flex-col justify-between min-h-[350px]">
          <div className="space-y-4">
            <span className="block text-[10px] font-black uppercase tracking-widest text-rose-500">
              Generated Message Card Draft
            </span>
            {generatedText ? (
              <div className="bg-white p-5 border-2 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-xs text-gray-800 font-bold whitespace-pre-wrap leading-relaxed">
                {generatedText}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400 font-bold text-xs">
                Generating sample greetings...
              </div>
            )}
          </div>

          <div className="pt-4 flex justify-between gap-4">
            <button
              onClick={() => copyToClipboard(generatedText, "main")}
              className="w-full bento-btn bg-white hover:bg-gray-100 text-black border-2 border-black py-2.5 text-xs font-black uppercase flex items-center justify-center space-x-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-0.5 transition-all"
            >
              {copiedId === "main" ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
              <span>{copiedId === "main" ? "COPIED TO CLIPBOARD!" : "COPY TO CLIPBOARD"}</span>
            </button>
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent(generatedText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-1/2 bento-btn bg-[#006633] hover:bg-[#005229] text-white text-xs font-black uppercase flex items-center justify-center space-x-1"
            >
              <span>SEND WHATSAPP &rarr;</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
