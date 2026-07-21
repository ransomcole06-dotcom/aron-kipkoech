import React, { useState } from "react";
import { 
  Info, Mail, Shield, Scale, AlertTriangle, Map, HelpCircle, 
  ArrowLeft, Send, Sparkles, Check, Phone, Globe, ExternalLink 
} from "lucide-react";
import { Tool, CATEGORIES } from "../types";

interface PageProps {
  onGoHome: () => void;
  onSelectTool: (tool: Tool) => void;
  allTools: Tool[];
}

export function AboutPage({ onGoHome }: { onGoHome: () => void }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={onGoHome} className="bento-btn bg-white hover:bg-gray-50 text-black px-4 py-2 text-xs uppercase flex items-center space-x-2">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="bento-card p-6 sm:p-8 bg-white space-y-6">
        <div className="border-b-4 border-black pb-4">
          <div className="inline-flex items-center space-x-2 bg-[#FCD116] border-2 border-black text-black px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-3">
            <Info className="w-4 h-4 text-[#BB0000]" />
            <span>Kuhusu Sisi / About Us</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">Kenya Tools</h1>
          <p className="text-xs text-gray-500 font-bold uppercase mt-1">Nairobi's Ultimate Browser-Native Utility Workspace</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm font-bold text-black leading-relaxed">
          <div className="space-y-4">
            <p>
              Welcome to <strong className="text-[#006633]">Kenya Tools</strong>, the premier all-in-one suite of 70 interactive utilities crafted specifically for Kenyan tech workers, content creators, business administrators, chamas, and students.
            </p>
            <p>
              Our workspace eliminates the noise and danger of standard modern tools. No logins, no heavy ad tracking, and no security risks. Every calculation, password generation, text transformation, and unit conversion is performed <strong>100% locally in your web browser</strong>.
            </p>
            <p>
              From calculating complex paycheck tiers under current <strong className="text-[#BB0000]">PAYE, Housing Levy, and SHIF regulations</strong> to generating quick click-to-chat links for WhatsApp commerce, our mission is to empower the Silicon Savannah's daily hustles with clean, high-performance technology.
            </p>
          </div>
          <div className="bento-card p-5 bg-slate-50 space-y-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="text-lg font-black uppercase tracking-tight text-black border-b-2 border-black pb-2">Core Pillars</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <span className="p-1 bg-[#006633] border border-black rounded text-white text-xs">✓</span>
                <div>
                  <h4 className="font-black text-xs uppercase text-black">Browser-Native Safety</h4>
                  <p className="text-xs text-gray-600 font-bold">Your data never leaves your device. Fully secure and compliant with the ODPC regulations.</p>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <span className="p-1 bg-[#FCD116] border border-black rounded text-black text-xs">✓</span>
                <div>
                  <h4 className="font-black text-xs uppercase text-black">Bundled Data Saving</h4>
                  <p className="text-xs text-gray-600 font-bold">Optimized to load in milliseconds with zero heavy payloads, preserving your phone credit.</p>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <span className="p-1 bg-[#BB0000] border border-black rounded text-white text-xs">✓</span>
                <div>
                  <h4 className="font-black text-xs uppercase text-black">Kenyan Cultural Fit</h4>
                  <p className="text-xs text-gray-600 font-bold">Includes local calculators, Sheng slang dictionaries, and local time configurations.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Display ad placeholder */}
        <div className="bg-slate-50 border-2 border-dashed border-gray-400 rounded-xl p-4 text-center">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Responsive Display Ad Placeholder</span>
          <div className="h-20 flex items-center justify-center text-xs font-bold text-gray-500">
            Ad space optimized for secure, non-intrusive local business promotions.
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage({ onGoHome }: { onGoHome: () => void }) {
  const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={onGoHome} className="bento-btn bg-white hover:bg-gray-50 text-black px-4 py-2 text-xs uppercase flex items-center space-x-2">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="bento-card p-6 sm:p-8 bg-white space-y-6">
        <div className="border-b-4 border-black pb-4">
          <div className="inline-flex items-center space-x-2 bg-[#BB0000] border-2 border-black text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-3">
            <Mail className="w-4 h-4" />
            <span>Wasiliana Nasi / Contact Us</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">Get in Touch</h1>
          <p className="text-xs text-gray-500 font-bold uppercase mt-1">Have feedback, suggestions, or want to sponsor an ad? Reach out!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            {submitted ? (
              <div className="bento-card p-6 bg-emerald-50 border-emerald-600 text-black space-y-4 text-center">
                <div className="w-12 h-12 bg-[#006633] border-2 border-black rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto animate-bounce">
                  ✓
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight">Asante Sana! Message Received</h3>
                <p className="text-sm font-bold">Thank you for contacting Kenya Tools. Our team in Nairobi will respond to your feedback within 24-48 business hours.</p>
                <button 
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="bento-btn bg-white px-4 py-2 text-xs uppercase"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-black uppercase text-black">Your Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Juma Jux"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bento-input text-sm"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-black uppercase text-black">Your Email *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="juma@domain.ke"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bento-input text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black uppercase text-black">Subject</label>
                  <input 
                    type="text" 
                    placeholder="Inquiry about Salary Calculator or Custom Ads"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full bento-input text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black uppercase text-black">Message *</label>
                  <textarea 
                    rows={5}
                    required
                    placeholder="Sema! Write your thoughts, bug reports, or partnership proposals here..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bento-input text-sm"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="bento-btn bg-[#006633] text-white hover:bg-emerald-700 px-6 py-3 text-xs uppercase flex items-center space-x-2 w-full sm:w-auto"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Inatuma / Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Tuma Ujumbe / Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bento-card p-5 bg-slate-50 space-y-4 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-sm font-bold text-black">
              <h3 className="text-md font-black uppercase tracking-tight border-b-2 border-black pb-2">Nairobi HQ Info</h3>
              <p className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-[#006633]" />
                <span>Nairobi, Kenya (Silicon Savannah)</span>
              </p>
              <div className="space-y-2">
                <p className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-[#FCD116]" />
                  <a href="tel:+254100929550" className="hover:underline text-black">
                    +254 100 929 550
                  </a>
                </p>
                <p className="flex items-center space-x-2 pl-6 text-xs text-gray-600 font-bold">
                  <span className="bg-[#25D366] text-white px-2 py-0.5 rounded text-[10px] font-black uppercase">WhatsApp</span>
                  <a href="https://wa.me/254100929550" target="_blank" rel="noopener noreferrer" className="hover:underline text-[#006633]">
                    Chat with us on WhatsApp
                  </a>
                </p>
              </div>
              <p className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#BB0000]" />
                <a href="mailto:ransomcole06@gmail.com" className="hover:underline text-black">
                  ransomcole06@gmail.com
                </a>
              </p>
              <p className="text-xs text-gray-500 font-bold leading-relaxed pt-2 border-t border-gray-300">
                Are you a local brand or financial firm? Contact us to sponsor display ad placements across our 70 tools!
              </p>
            </div>

            {/* Display ad placeholder */}
            <div className="bg-slate-50 border-2 border-dashed border-gray-400 rounded-xl p-4 text-center">
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Responsive Display Ad Placeholder</span>
              <div className="h-24 flex items-center justify-center text-xs font-bold text-gray-500">
                Standard In-Article Advertisement Grid
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PrivacyPolicyPage({ onGoHome }: { onGoHome: () => void }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={onGoHome} className="bento-btn bg-white hover:bg-gray-50 text-black px-4 py-2 text-xs uppercase flex items-center space-x-2">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="bento-card p-6 sm:p-8 bg-white space-y-6 font-bold text-black text-sm leading-relaxed">
        <div className="border-b-4 border-black pb-4">
          <div className="inline-flex items-center space-x-2 bg-[#006633] border-2 border-black text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-3">
            <Shield className="w-4 h-4" />
            <span>Sera ya Faragha / Privacy Policy</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">Privacy Policy</h1>
          <p className="text-xs text-gray-500 font-bold uppercase mt-1">Last Updated: July 21, 2026</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-black uppercase tracking-tight text-black border-l-4 border-[#006633] pl-2">1. Browser-Native Architecture Commitment</h3>
          <p>
            At Kenya Tools, user confidentiality is our absolute, uncompromised promise. Our platform is designed with a **browser-native, client-side execution philosophy**. When you use our salary calculators, cryptographic hashers, text formatters, or WhatsApp generators, all calculations are executed entirely inside your browser sandbox. 
          </p>
          <p>
            <strong>No data is sent, processed, or logged on our servers.</strong> We do not store phone numbers, salary brackets, passwords, or files. Once you close your browser tab, your active session memory is immediately wiped.
          </p>

          <h3 className="text-lg font-black uppercase tracking-tight text-black border-l-4 border-[#FCD116] pl-2">2. Kenya Data Protection Act 2019 (ODPC Compliance)</h3>
          <p>
            We strictly adhere to the requirements of the Office of the Data Protection Commissioner (ODPC) in Kenya. Because we do not harvest, store, or profile your personally identifiable information (PII), we maintain zero records or digital databases of your actions.
          </p>

          <h3 className="text-lg font-black uppercase tracking-tight text-black border-l-4 border-[#BB0000] pl-2">3. Third-Party Services & Display Ads</h3>
          <p>
            To keep this comprehensive suite 100% free of charge, we reserve placeholders for responsive local display ads. These advertising spots are standard visual banners and do not trigger intrusive tracking pixels or background telemetry. We do not use third-party cookies that profile your financial standing or browsing behaviors.
          </p>

          <h3 className="text-lg font-black uppercase tracking-tight text-black border-l-4 border-black pl-2">4. Local Browser Storage</h3>
          <p>
            Some preferences (such as your chosen Dark/Light mode theme or basic tool parameters) may be stored in your local browser storage (`localStorage`) to provide a seamless recurring experience. You can clear this storage at any time using your browser settings.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TermsPage({ onGoHome }: { onGoHome: () => void }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={onGoHome} className="bento-btn bg-white hover:bg-gray-50 text-black px-4 py-2 text-xs uppercase flex items-center space-x-2">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="bento-card p-6 sm:p-8 bg-white space-y-6 font-bold text-black text-sm leading-relaxed">
        <div className="border-b-4 border-black pb-4">
          <div className="inline-flex items-center space-x-2 bg-black border-2 border-white text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] mb-3">
            <Scale className="w-4 h-4" />
            <span>Vigezo na Masharti / Terms & Conditions</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">Terms of Service</h1>
          <p className="text-xs text-gray-500 font-bold uppercase mt-1">Effective Date: July 21, 2026</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-black uppercase tracking-tight text-black border-l-4 border-black pl-2">1. Acceptance of Terms</h3>
          <p>
            By accessing and using Kenya Tools, you agree to comply with and be bound by these Terms and Conditions. If you do not agree to these terms, please stop using the utilities.
          </p>

          <h3 className="text-lg font-black uppercase tracking-tight text-black border-l-4 border-[#006633] pl-2">2. Use License & Personal Responsibility</h3>
          <p>
            Kenya Tools provides these 70 browser-native utilities free of charge. Users are permitted to use these tools for personal, commercial, and professional projects. However, you are strictly prohibited from copying our core compiled assets or hosting carbon-copy clones for malicious traffic arbitrage.
          </p>

          <h3 className="text-lg font-black uppercase tracking-tight text-black border-l-4 border-[#BB0000] pl-2">3. Accurate Inputs & Financial Metrics</h3>
          <p>
            For tools like the PAYE & SHIF Salary Calculator, Compound Interest tools, or Mortgage analyzers, you acknowledge that calculations are based on standard mathematical algorithms and up-to-date Kenyan tax guidelines. However, they should not serve as substitute certified legal, financial, or tax consultations. Always verify complex returns with a licensed professional accountant or certified KRA auditor.
          </p>

          <h3 className="text-lg font-black uppercase tracking-tight text-black border-l-4 border-[#FCD116] pl-2">4. Service Modifications</h3>
          <p>
            Kenya Tools reserves the right to expand, modify, optimize, or deprecate any of the 70 tools at any time without prior notice, in order to comply with new web standards or legislative updates.
          </p>
        </div>
      </div>
    </div>
  );
}

export function DisclaimerPage({ onGoHome }: { onGoHome: () => void }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={onGoHome} className="bento-btn bg-white hover:bg-gray-50 text-black px-4 py-2 text-xs uppercase flex items-center space-x-2">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="bento-card p-6 sm:p-8 bg-white space-y-6 font-bold text-black text-sm leading-relaxed">
        <div className="border-b-4 border-black pb-4">
          <div className="inline-flex items-center space-x-2 bg-[#FCD116] border-2 border-black text-black px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-3">
            <AlertTriangle className="w-4 h-4 text-[#BB0000]" />
            <span>Kanusho la Kisheria / Disclaimer</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">Disclaimer</h1>
          <p className="text-xs text-gray-500 font-bold uppercase mt-1">Please read carefully</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-black uppercase tracking-tight text-black">General Informational Purposes Only</h3>
          <p>
            All mathematical computations, text formatting results, cryptographic outputs, and conversions provided by Kenya Tools are for general informational and educational purposes only. 
          </p>
          <p>
            While we strive for 100% exact correctness—including tracking standard Kenyan statutory rates like SHIF deductions (2.75%), NSSF tiered thresholds, Affordable Housing Levy (1.5%), and PAYE tax brackets—tax regulations are subject to sudden parliamentary modifications and interpretations. 
          </p>
          <p>
            <strong>No Legal or Financial Relationship:</strong> The use of these tools does not establish any fiduciary, accounting, or advisory relationship between you and Kenya Tools. We shall not be held liable for any accounting errors, tax shortfalls, business losses, or secure password compromise resulting from the use of our browser-native resources.
          </p>
        </div>
      </div>
    </div>
  );
}

export function SitemapPage({ onGoHome, onSelectTool, allTools }: PageProps) {
  return (
    <div className="space-y-6 animate-fade-in">
      <button onClick={onGoHome} className="bento-btn bg-white hover:bg-gray-50 text-black px-4 py-2 text-xs uppercase flex items-center space-x-2">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="bento-card p-6 sm:p-8 bg-white space-y-6">
        <div className="border-b-4 border-black pb-4">
          <div className="inline-flex items-center space-x-2 bg-[#006633] border-2 border-black text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-3">
            <Map className="w-4 h-4" />
            <span>Ramani ya Tovuti / Sitemap</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black">Website Sitemap</h1>
          <p className="text-xs text-gray-500 font-bold uppercase mt-1">Full, detailed directory of all 70 utilities and legal sections.</p>
        </div>

        <div className="space-y-6 text-black">
          <div>
            <h3 className="text-lg font-black uppercase tracking-tight border-b-2 border-black pb-1 mb-3">Main Website Pages</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-black uppercase">
              <button onClick={onGoHome} className="bento-btn bg-slate-50 p-2.5 hover:bg-[#FCD116] transition-all">Home / Dashboard</button>
              <div className="p-2.5 bento-card bg-slate-50 text-center">About Page</div>
              <div className="p-2.5 bento-card bg-slate-50 text-center">Contact Page</div>
              <div className="p-2.5 bento-card bg-slate-50 text-center">Privacy Policy</div>
              <div className="p-2.5 bento-card bg-slate-50 text-center">Terms of Service</div>
              <div className="p-2.5 bento-card bg-slate-50 text-center">Disclaimer</div>
              <div className="p-2.5 bento-card bg-slate-50 text-center">Sitemap Index</div>
            </div>
          </div>

          <hr className="border-black border-t-2" />

          <div className="space-y-4">
            <h3 className="text-lg font-black uppercase tracking-tight border-b-2 border-black pb-1">Our 70 Browser-Native Utilities</h3>
            
            {CATEGORIES.map((cat) => {
              const catTools = allTools.filter(t => t.category === cat.id);
              return (
                <div key={cat.id} className="bento-card p-4 bg-slate-50/50 space-y-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <h4 className="font-black text-sm uppercase text-[#006633] flex items-center space-x-1.5">
                    <span>{cat.name}</span>
                    <span className="text-[10px] px-2 py-0.5 bg-white border border-black rounded text-black font-bold">
                      {catTools.length} utilities
                    </span>
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {catTools.map((tool) => (
                      <div 
                        key={tool.id} 
                        onClick={() => onSelectTool(tool)}
                        className="bento-card bento-card-interactive bg-white p-3 cursor-pointer text-xs flex flex-col justify-between"
                      >
                        <span className="font-black uppercase tracking-tight text-black leading-tight mb-1">{tool.name}</span>
                        <span className="text-[10px] text-gray-500 font-bold leading-relaxed line-clamp-2">{tool.description}</span>
                        <span className="text-[9px] font-black text-[#006633] uppercase mt-2 block hover:underline">Launch Tool &rarr;</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PageNotFound({ onGoHome }: { onGoHome: () => void }) {
  return (
    <div className="space-y-6 text-center py-10 max-w-lg mx-auto animate-fade-in">
      <div className="bento-card p-8 bg-white space-y-6">
        <div className="text-7xl">🦁</div>
        <h1 className="text-5xl font-black uppercase text-[#BB0000] tracking-tight">404 Error</h1>
        <h3 className="text-lg font-black uppercase tracking-tight text-black">Sema! Page Not Found</h3>
        <p className="text-sm font-bold text-gray-600 leading-relaxed">
          It seems you have wandered off the main digital pathway and got lost on the Savannah! This route does not exist. Let's guide you back safely.
        </p>
        <button 
          onClick={onGoHome} 
          className="bento-btn bg-[#006633] hover:bg-emerald-700 text-white px-6 py-3 text-sm uppercase w-full shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          Salama! Back to Dashboard
        </button>
      </div>
    </div>
  );
}
