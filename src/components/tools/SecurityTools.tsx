import React, { useState, useEffect } from "react";
import { Copy, Check, ShieldAlert, Key, Lock, Eye, EyeOff, RefreshCw, Code } from "lucide-react";

interface SecurityToolsProps {
  toolId: string;
}

// Compact helper for MD5 hash generation (Standard JS implementation to avoid npm bloat)
function calculateMD5(string: string): string {
  function RotateLeft(lValue: number, iShiftBits: number) {
    return (lValue << iShiftBits) | (lValue >>> (32 - iShiftBits));
  }
  function AddUnsigned(lX: number, lY: number) {
    const lX4 = lX & 0x40000000;
    const lY4 = lY & 0x40000000;
    const lX8 = lX & 0x80000000;
    const lY8 = lY & 0x80000000;
    const lResult = (lX & 0x3fffffff) + (lY & 0x3fffffff);
    if (lX4 & lY4) return lResult ^ 0x80000000 ^ lX8 ^ lY8;
    if (lX4 | lY4) {
      if (lResult & 0x40000000) return lResult ^ 0xc0000000 ^ lX8 ^ lY8;
      else return lResult ^ 0x40000000 ^ lX8 ^ lY8;
    } else return lResult ^ lX8 ^ lY8;
  }
  function F(x: number, y: number, z: number) { return (x & y) | (~x & z); }
  function G(x: number, y: number, z: number) { return (x & z) | (y & ~z); }
  function H(x: number, y: number, z: number) { return x ^ y ^ z; }
  function I(x: number, y: number, z: number) { return y ^ (x | ~z); }
  function FF(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = AddUnsigned(a, AddUnsigned(AddUnsigned(F(b, c, d), x), ac));
    return AddUnsigned(RotateLeft(a, s), b);
  }
  function GG(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = AddUnsigned(a, AddUnsigned(AddUnsigned(G(b, c, d), x), ac));
    return AddUnsigned(RotateLeft(a, s), b);
  }
  function HH(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = AddUnsigned(a, AddUnsigned(AddUnsigned(H(b, c, d), x), ac));
    return AddUnsigned(RotateLeft(a, s), b);
  }
  function II(a: number, b: number, c: number, d: number, x: number, s: number, ac: number) {
    a = AddUnsigned(a, AddUnsigned(AddUnsigned(I(b, c, d), x), ac));
    return AddUnsigned(RotateLeft(a, s), b);
  }
  function ConvertToWordArray(string: string) {
    let lWordCount;
    const lMessageLength = string.length;
    const lNumberOfWords_temp1 = lMessageLength + 8;
    const lNumberOfWords_temp2 = (lNumberOfWords_temp1 - (lNumberOfWords_temp1 % 64)) / 64;
    const lNumberOfWords = (lNumberOfWords_temp2 + 1) * 16;
    const lWordArray = Array(lNumberOfWords - 1);
    let lBytePosition = 0;
    let lByteCount = 0;
    while (lByteCount < lMessageLength) {
      lWordCount = (lByteCount - (lByteCount % 4)) / 4;
      lBytePosition = (lByteCount % 4) * 8;
      lWordArray[lWordCount] = lWordArray[lWordCount] | (string.charCodeAt(lByteCount) << lBytePosition);
      lByteCount++;
    }
    lWordCount = (lByteCount - (lByteCount % 4)) / 4;
    lBytePosition = (lByteCount % 4) * 8;
    lWordArray[lWordCount] = lWordArray[lWordCount] | (0x80 << lBytePosition);
    lWordArray[lNumberOfWords - 2] = lMessageLength << 3;
    lWordArray[lNumberOfWords - 1] = lMessageLength >>> 29;
    return lWordArray;
  }
  function WordToHex(lValue: number) {
    let WordToHexValue = "", WordToHexValue_temp = "", lByte, lCount;
    for (lCount = 0; lCount <= 3; lCount++) {
      lByte = (lValue >>> (lCount * 8)) & 255;
      WordToHexValue_temp = "0" + lByte.toString(16);
      WordToHexValue = WordToHexValue + WordToHexValue_temp.substr(WordToHexValue_temp.length - 2, 2);
    }
    return WordToHexValue;
  }
  function Utf8Encode(string: string) {
    string = string.replace(/\r\n/g, "\n");
    let utftext = "";
    for (let n = 0; n < string.length; n++) {
      const c = string.charCodeAt(n);
      if (c < 128) {
        utftext += String.fromCharCode(c);
      } else if (c > 127 && c < 2048) {
        utftext += String.fromCharCode((c >> 6) | 192);
        utftext += String.fromCharCode((c & 63) | 128);
      } else {
        utftext += String.fromCharCode((c >> 12) | 224);
        utftext += String.fromCharCode(((c >> 6) & 63) | 128);
        utftext += String.fromCharCode((c & 63) | 128);
      }
    }
    return utftext;
  }
  let x = [];
  let k, AA, BB, CC, DD, a, b, c, d;
  const S11 = 7, S12 = 12, S13 = 17, S14 = 22;
  const S21 = 5, S22 = 9, S23 = 14, S24 = 20;
  const S31 = 4, S32 = 11, S33 = 16, S34 = 23;
  const S41 = 6, S42 = 10, S43 = 15, S44 = 21;
  string = Utf8Encode(string);
  x = ConvertToWordArray(string);
  a = 0x67452301; b = 0xefcdab89; c = 0x98badcfe; d = 0x10325476;
  for (k = 0; k < x.length; k += 16) {
    AA = a; BB = b; CC = c; DD = d;
    a = FF(a, b, c, d, x[k + 0], S11, 0xd76aa478); d = FF(d, a, b, c, x[k + 1], S12, 0xe8c7b756); c = FF(c, d, a, b, x[k + 2], S13, 0x242070db); b = FF(b, c, d, a, x[k + 3], S14, 0xc1bdceee);
    a = FF(a, b, c, d, x[k + 4], S11, 0xf57c0faf); d = FF(d, a, b, c, x[k + 5], S12, 0x4787c62a); c = FF(c, d, a, b, x[k + 6], S13, 0xa8304613); b = FF(b, c, d, a, x[k + 7], S14, 0xfd469501);
    a = FF(a, b, c, d, x[k + 8], S11, 0x698098d8); d = FF(d, a, b, c, x[k + 9], S12, 0x8b44f7af); c = FF(c, d, a, b, x[k + 10], S13, 0xffff5bb1); b = FF(b, c, d, a, x[k + 11], S14, 0x895cd7be);
    a = FF(a, b, c, d, x[k + 12], S11, 0x6b901122); d = FF(d, a, b, c, x[k + 13], S12, 0xfd987193); c = FF(c, d, a, b, x[k + 14], S13, 0xa679438e); b = FF(b, c, d, a, x[k + 15], S14, 0x49b40821);
    a = GG(a, b, c, d, x[k + 1], S21, 0xf61e2562); d = GG(d, a, b, c, x[k + 6], S22, 0xc040b340); c = GG(c, d, a, b, x[k + 11], S23, 0x265e5a51); b = GG(b, c, d, a, x[k + 0], S24, 0xe9b6c7aa);
    a = GG(a, b, c, d, x[k + 5], S21, 0xd62f105d); d = GG(d, a, b, c, x[k + 10], S22, 0x2441453); c = GG(c, d, a, b, x[k + 15], S23, 0xd8a1e681); b = GG(b, c, d, a, x[k + 4], S24, 0xe7d3fbc8);
    a = GG(a, b, c, d, x[k + 9], S21, 0x21e1cde6); d = GG(d, a, b, c, x[k + 14], S22, 0xc33707d6); c = GG(c, d, a, b, x[k + 3], S23, 0xf4d50d87); b = GG(b, c, d, a, x[k + 8], S24, 0x455a14ed);
    a = GG(a, b, c, d, x[k + 13], S21, 0xa9e3e905); d = GG(d, a, b, c, x[k + 2], S22, 0xfcefa3f8); c = GG(c, d, a, b, x[k + 7], S23, 0x676f02d9); b = GG(b, c, d, a, x[k + 12], S24, 0x8d2a4c8a);
    a = HH(a, b, c, d, x[k + 5], S31, 0xfffa3942); d = HH(d, a, b, c, x[k + 8], S32, 0x8771f681); c = HH(c, d, a, b, x[k + 11], S33, 0x6d9d6122); b = HH(b, c, d, a, x[k + 14], S34, 0xfde5380c);
    a = HH(a, b, c, d, x[k + 1], S31, 0xa4beea44); d = HH(d, a, b, c, x[k + 4], S32, 0x4bdecfa9); c = HH(c, d, a, b, x[k + 7], S33, 0xf6bb4b60); b = HH(b, c, d, a, x[k + 10], S34, 0xbebfbc70);
    a = HH(a, b, c, d, x[k + 13], S31, 0x289b7ec6); d = HH(d, a, b, c, x[k + 0], S32, 0xeaa127fa); c = HH(c, d, a, b, x[k + 3], S33, 0xd4ef3085); b = HH(b, c, d, a, x[k + 6], S34, 0x4881d05);
    a = HH(a, b, c, d, x[k + 9], S31, 0xd9d4d039); d = HH(d, a, b, c, x[k + 12], S32, 0xe6db99e5); c = HH(c, d, a, b, x[k + 15], S33, 0x1fa27cf8); b = HH(b, c, d, a, x[k + 2], S34, 0xc4ac5665);
    a = II(a, b, c, d, x[k + 0], S41, 0xf4292244); d = II(d, a, b, c, x[k + 7], S42, 0x432aff97); c = II(c, d, a, b, x[k + 14], S43, 0xab9423a7); b = II(b, c, d, a, x[k + 5], S44, 0xfc93a039);
    a = II(a, b, c, d, x[k + 12], S41, 0x655b59c3); d = II(d, a, b, c, x[k + 3], S42, 0x8f0ccc92); c = II(c, d, a, b, x[k + 10], S43, 0xffeff47d); b = II(b, c, d, a, x[k + 1], S44, 0x85845dd1);
    a = II(a, b, c, d, x[k + 8], S41, 0x6fa87e4f); d = II(d, a, b, c, x[k + 15], S42, 0xfe2ce6e0); c = II(c, d, a, b, x[k + 6], S43, 0xa3014314); b = II(b, c, d, a, x[k + 13], S44, 0x4e0811a1);
    a = II(a, b, c, d, x[k + 4], S41, 0xf7537e82); d = II(d, a, b, c, x[k + 11], S42, 0xbd3af235); c = II(c, d, a, b, x[k + 2], S43, 0x2ad7d2bb); b = II(b, c, d, a, x[k + 9], S44, 0xeb86d391);
    a = AddUnsigned(a, AA); b = AddUnsigned(b, BB); c = AddUnsigned(c, CC); d = AddUnsigned(d, DD);
  }
  const temp = WordToHex(a) + WordToHex(b) + WordToHex(c) + WordToHex(d);
  return temp.toLowerCase();
}

export const SecurityTools: React.FC<SecurityToolsProps> = ({ toolId }) => {
  const [copied, setCopied] = useState<string | null>(null);

  const triggerCopy = (text: string, id = "default") => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  // 1 & 2. Password Generator & Strength Checker
  const [pLength, setPLength] = useState(16);
  const [pUppercase, setPUppercase] = useState(true);
  const [pLowercase, setPLowercase] = useState(true);
  const [pNumbers, setPNumbers] = useState(true);
  const [pSymbols, setPSymbols] = useState(true);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const generatePassword = () => {
    let chars = "";
    if (pUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (pLowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (pNumbers) chars += "0123456789";
    if (pSymbols) chars += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

    if (!chars) {
      setPassword("Please select at least one option.");
      return;
    }

    let pass = "";
    for (let i = 0; i < pLength; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(pass);
  };

  useEffect(() => {
    generatePassword();
  }, [pLength, pUppercase, pLowercase, pNumbers, pSymbols]);

  const checkStrength = (pass: string) => {
    if (!pass) return { score: 0, label: "None", color: "bg-gray-200" };
    let score = 0;
    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) return { score: 1, label: "Very Weak", color: "bg-red-500", text: "text-red-500" };
    if (score <= 4) return { score: 2, label: "Medium", color: "bg-amber-500", text: "text-amber-500" };
    if (score <= 5) return { score: 3, label: "Strong", color: "bg-emerald-500", text: "text-emerald-500" };
    return { score: 4, label: "Excellent / Military Grade", color: "bg-teal-500", text: "text-teal-600" };
  };

  const strength = checkStrength(password);

  // 3. Random String Generator
  const [rsLength, setRsLength] = useState(32);
  const [rsQuantity, setRsQuantity] = useState(3);
  const [rsPrefix, setRsPrefix] = useState("");
  const [rsSuffix, setRsSuffix] = useState("");
  const [rsResults, setRsResults] = useState<string[]>([]);

  const generateRandomStrings = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const results = [];
    for (let q = 0; q < rsQuantity; q++) {
      let str = "";
      for (let i = 0; i < rsLength; i++) {
        str += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      results.push(`${rsPrefix}${str}${rsSuffix}`);
    }
    setRsResults(results);
  };

  // 4. UUID Generator
  const [uuidQuantity, setUuidQuantity] = useState(5);
  const [uuidResults, setUuidResults] = useState<string[]>([]);

  const generateUUIDs = () => {
    const list = [];
    for (let i = 0; i < uuidQuantity; i++) {
      // Basic RFC4122 v4 UUID generator in pure JS
      const uuid = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
      list.push(uuid);
    }
    setUuidResults(list);
  };

  // 5, 6, 7, 8, 9, 10. Crypto Hashers & Base64/URL Encoders
  const [codecInput, setCodecInput] = useState("Sema Kenya! 🇰🇪");
  const [sha256Result, setSha256Result] = useState("");

  const calculateSHA256 = async (text: string) => {
    try {
      const msgBuffer = new TextEncoder().encode(text);
      const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
      setSha256Result(hashHex);
    } catch (e) {
      setSha256Result("WebCrypto not supported in this frame.");
    }
  };

  useEffect(() => {
    if (codecInput) {
      calculateSHA256(codecInput);
    }
  }, [codecInput]);

  const getBase64Encoded = (text: string) => {
    try {
      return btoa(unescape(encodeURIComponent(text)));
    } catch (e) {
      return "Encoding failed.";
    }
  };

  const getBase64Decoded = (text: string) => {
    try {
      return decodeURIComponent(escape(atob(text)));
    } catch (e) {
      return "Invalid Base64 string.";
    }
  };

  const getUrlEncoded = (text: string) => encodeURIComponent(text);
  const getUrlDecoded = (text: string) => {
    try {
      return decodeURIComponent(text);
    } catch (e) {
      return "Invalid URL encoded string.";
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-rose-50 text-rose-600 rounded-xl">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Password, Hash & Security Utilities</h2>
          <p className="text-sm text-gray-500">Securely generate military-grade keys, hashes, and decode standard payloads.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tool 1 & 2: Password Generator */}
        <div className="p-5 bg-gray-50 border border-gray-100 rounded-2xl space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-800 flex items-center space-x-2">
              <Key className="w-4 h-4 text-rose-500" />
              <span>Password Generator & Strength</span>
            </h3>
            <button onClick={generatePassword} className="p-1.5 bg-white hover:bg-gray-100 rounded-lg border border-gray-100 transition-all">
              <RefreshCw className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          <div className="relative bg-white p-4 rounded-xl border border-gray-200 flex justify-between items-center">
            <input
              type={showPassword ? "text" : "password"}
              readOnly
              value={password}
              className="font-mono text-sm font-bold text-gray-800 bg-transparent flex-1 focus:outline-none"
            />
            <div className="flex items-center space-x-2">
              <button onClick={() => setShowPassword(!showPassword)} className="p-1 text-gray-400 hover:text-gray-600">
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button onClick={() => triggerCopy(password, "pass")} className="p-1 text-gray-400 hover:text-rose-600">
                {copied === "pass" ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Strength meter */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-gray-400">STRENGTH:</span>
              <span className={`font-extrabold ${strength.text}`}>{strength.label}</span>
            </div>
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${strength.color}`}
                style={{ width: `${(strength.score / 4) * 100}%` }}
              />
            </div>
          </div>

          {/* Config options */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold text-gray-500">PASSWORD LENGTH: {pLength}</span>
              <input
                type="range"
                min={8}
                max={64}
                value={pLength}
                onChange={(e) => setPLength(Number(e.target.value))}
                className="w-32 accent-rose-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { label: "Uppercase (A-Z)", val: pUppercase, setter: setPUppercase },
                { label: "Lowercase (a-z)", val: pLowercase, setter: setPLowercase },
                { label: "Numbers (0-9)", val: pNumbers, setter: setPNumbers },
                { label: "Symbols (&*#)", val: pSymbols, setter: setPSymbols }
              ].map((opt, i) => (
                <label key={i} className="flex items-center space-x-2 bg-white p-2.5 rounded-lg border border-gray-100 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={opt.val}
                    onChange={(e) => opt.setter(e.target.checked)}
                    className="rounded border-gray-300 text-rose-500 focus:ring-rose-500 h-4 w-4"
                  />
                  <span className="font-medium text-gray-600">{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Tool 5, 6, 7, 8, 9, 10: Cryptographic Hash & Codec Workspace */}
        <div className="p-5 bg-gray-50 border border-gray-100 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-gray-800 flex items-center space-x-2">
            <Code className="w-4 h-4 text-rose-500" />
            <span>Crypto Hash & Encoder Workspace</span>
          </h3>

          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase">Input Text</label>
            <input
              type="text"
              value={codecInput}
              onChange={(e) => setCodecInput(e.target.value)}
              className="w-full px-3 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none"
            />
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {[
              { label: "SHA-256 Hash", val: sha256Result || "Calculating..." },
              { label: "MD5 Hash", val: codecInput ? calculateMD5(codecInput) : "" },
              { label: "Base64 Encoded", val: codecInput ? getBase64Encoded(codecInput) : "" },
              { label: "Base64 Decoded (Assume Input is Base64)", val: codecInput ? getBase64Decoded(codecInput) : "" },
              { label: "URL Encoded", val: codecInput ? getUrlEncoded(codecInput) : "" },
              { label: "URL Decoded", val: codecInput ? getUrlDecoded(codecInput) : "" }
            ].map((hash, index) => (
              <div key={index} className="bg-white p-3 rounded-xl border border-gray-100 flex justify-between items-center text-xs">
                <div className="overflow-hidden mr-3">
                  <span className="block text-[10px] font-bold text-gray-400 uppercase mb-0.5">{hash.label}</span>
                  <span className="font-mono text-gray-700 truncate block select-all">{hash.val || "Waiting for input..."}</span>
                </div>
                {hash.val && (
                  <button
                    onClick={() => triggerCopy(hash.val, `hash-${index}`)}
                    className="p-1 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded"
                  >
                    {copied === `hash-${index}` ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tool 3: Random String Generator */}
        <div className="p-5 bg-gray-50 border border-gray-100 rounded-2xl space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-800 flex items-center space-x-2">
              <Lock className="w-4 h-4 text-rose-500" />
              <span>Random String Generator</span>
            </h3>
            <button onClick={generateRandomStrings} className="p-1.5 bg-white hover:bg-gray-100 rounded-lg border border-gray-100 text-xs font-bold text-rose-600 transition-all">
              Generate
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1">Prefix</label>
              <input type="text" value={rsPrefix} onChange={e => setRsPrefix(e.target.value)} placeholder="KEY_" className="w-full px-3 py-2 bg-white rounded-lg border" />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1">Suffix</label>
              <input type="text" value={rsSuffix} onChange={e => setRsSuffix(e.target.value)} placeholder="_DEV" className="w-full px-3 py-2 bg-white rounded-lg border" />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1">Length</label>
              <input type="number" value={rsLength} onChange={e => setRsLength(Number(e.target.value))} className="w-full px-3 py-2 bg-white rounded-lg border" />
            </div>
            <div>
              <label className="block text-[10px] text-gray-400 font-bold mb-1">Quantity</label>
              <input type="number" value={rsQuantity} onChange={e => setRsQuantity(Number(e.target.value))} className="w-full px-3 py-2 bg-white rounded-lg border" />
            </div>
          </div>

          <div className="space-y-1.5 max-h-36 overflow-y-auto">
            {rsResults.map((str, idx) => (
              <div key={idx} className="bg-white px-3 py-2 rounded-lg border text-xs font-mono flex justify-between items-center">
                <span className="truncate">{str}</span>
                <button onClick={() => triggerCopy(str, `rs-${idx}`)} className="text-gray-400 hover:text-rose-500">
                  {copied === `rs-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Tool 4: UUID Generator */}
        <div className="p-5 bg-gray-50 border border-gray-100 rounded-2xl space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-gray-800 flex items-center space-x-2">
              <Code className="w-4 h-4 text-rose-500" />
              <span>UUID Generator</span>
            </h3>
            <button onClick={generateUUIDs} className="p-1.5 bg-white hover:bg-gray-100 rounded-lg border border-gray-100 text-xs font-bold text-rose-600 transition-all">
              Generate RFC4122
            </button>
          </div>

          <div>
            <label className="block text-[10px] text-gray-400 font-bold mb-1.5">Quantity to generate</label>
            <input
              type="number"
              min={1}
              max={50}
              value={uuidQuantity}
              onChange={e => setUuidQuantity(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white border rounded-xl text-xs"
            />
          </div>

          <div className="space-y-1.5 max-h-36 overflow-y-auto">
            {uuidResults.map((uuid, idx) => (
              <div key={idx} className="bg-white px-3 py-2 rounded-lg border text-xs font-mono flex justify-between items-center">
                <span>{uuid}</span>
                <button onClick={() => triggerCopy(uuid, `uuid-${idx}`)} className="text-gray-400 hover:text-rose-500">
                  {copied === `uuid-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
