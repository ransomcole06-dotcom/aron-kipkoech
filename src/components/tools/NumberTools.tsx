import React, { useState } from "react";
import { Calculator, Percent, DollarSign, Users, Award, ShieldAlert } from "lucide-react";

interface NumberToolsProps {
  toolId: string;
}

export const NumberTools: React.FC<NumberToolsProps> = ({ toolId }) => {
  const [activeTab, setActiveTab] = useState<"percentage" | "discount" | "profit-loss" | "tip" | "tax-vat" | "loan-emi">("percentage");

  // Percentage state
  const [pVal1, setPVal1] = useState(15);
  const [pVal2, setPVal2] = useState(250);
  const [pChange1, setPChange1] = useState(100);
  const [pChange2, setPChange2] = useState(150);

  // Discount state
  const [originalPrice, setOriginalPrice] = useState(1500);
  const [discountPercent, setDiscountPercent] = useState(20);

  // Profit/Loss state
  const [costPrice, setCostPrice] = useState(1000);
  const [sellingPrice, setSellingPrice] = useState(1250);

  // Tip state
  const [billAmount, setBillAmount] = useState(2000);
  const [tipPercent, setTipPercent] = useState(10);
  const [splitPeople, setSplitPeople] = useState(4);

  // Tax & VAT/GST state
  const [taxAmount, setTaxAmount] = useState(5000);
  const [taxRate, setTaxRate] = useState(16); // 16% standard VAT Kenya

  // Loan & EMI state
  const [loanPrincipal, setLoanPrincipal] = useState(100000);
  const [loanInterestRate, setLoanInterestRate] = useState(12);
  const [loanDurationMonths, setLoanDurationMonths] = useState(24);

  // Calculations
  const calcPercentOf = (pVal1 * pVal2) / 100;
  const calcWhatPercent = pVal2 !== 0 ? (pVal1 / pVal2) * 100 : 0;
  const calcPercentChange = pChange1 !== 0 ? ((pChange2 - pChange1) / pChange1) * 100 : 0;

  const discountSavings = (originalPrice * discountPercent) / 100;
  const finalPrice = originalPrice - discountSavings;

  const profitAmount = sellingPrice - costPrice;
  const profitPercent = costPrice !== 0 ? (profitAmount / costPrice) * 100 : 0;

  const tipAmountTotal = (billAmount * tipPercent) / 100;
  const billTotalWithTip = billAmount + tipAmountTotal;
  const tipPerPerson = splitPeople > 0 ? tipAmountTotal / splitPeople : 0;
  const totalPerPerson = splitPeople > 0 ? billTotalWithTip / splitPeople : 0;

  // VAT (Kenya standard: 16% inclusive vs exclusive)
  const vatExclusiveTotal = taxAmount * (1 + taxRate / 100);
  const vatInclusiveTax = taxAmount - taxAmount / (1 + taxRate / 100);
  const vatInclusiveBase = taxAmount / (1 + taxRate / 100);

  // Loan EMI formula: EMI = [P x R x (1+R)^N]/[((1+R)^N)-1]
  const monthlyRate = loanInterestRate / 12 / 100;
  const emiVal = monthlyRate > 0 
    ? (loanPrincipal * monthlyRate * Math.pow(1 + monthlyRate, loanDurationMonths)) / 
      (Math.pow(1 + monthlyRate, loanDurationMonths) - 1)
    : loanPrincipal / loanDurationMonths;
  
  const totalPayment = emiVal * loanDurationMonths;
  const totalInterest = totalPayment - loanPrincipal;

  return (
    <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
          <Calculator className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Numerical & Commercial Calculators</h2>
          <p className="text-sm text-gray-500">Calculate percentage changes, business margins, bill splits, taxes, and loan EMIs instantly.</p>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-thin border-b border-gray-100">
        {[
          { id: "percentage", label: "Percentage" },
          { id: "discount", label: "Discount" },
          { id: "profit-loss", label: "Profit & Loss" },
          { id: "tip", label: "Tip & Split" },
          { id: "tax-vat", label: "VAT & Tax" },
          { id: "loan-emi", label: "Loan & EMI" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 text-xs font-bold rounded-lg whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? "bg-amber-600 text-white shadow-sm"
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
          {activeTab === "percentage" && (
            <>
              <h3 className="text-sm font-bold text-gray-800">Percentage Inputs</h3>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-gray-500">Value A: {pVal1}</span>
                  <input type="range" min={0} max={1000} value={pVal1} onChange={(e) => setPVal1(Number(e.target.value))} className="w-full accent-amber-600" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-gray-500">Value B: {pVal2}</span>
                  <input type="range" min={1} max={5000} value={pVal2} onChange={(e) => setPVal2(Number(e.target.value))} className="w-full accent-amber-600" />
                </div>
                <hr className="border-gray-200" />
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">Change From:</label>
                    <input type="number" value={pChange1} onChange={e => setPChange1(Number(e.target.value))} className="w-full p-2 bg-white rounded-lg border" />
                  </div>
                  <div>
                    <label className="block text-gray-400 font-bold mb-1">To:</label>
                    <input type="number" value={pChange2} onChange={e => setPChange2(Number(e.target.value))} className="w-full p-2 bg-white rounded-lg border" />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "discount" && (
            <>
              <h3 className="text-sm font-bold text-gray-800">Discount Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Original Price (KES)</label>
                  <input type="number" value={originalPrice} onChange={e => setOriginalPrice(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border font-bold" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-gray-500">Discount: {discountPercent}%</span>
                  <input type="range" min={0} max={100} value={discountPercent} onChange={(e) => setDiscountPercent(Number(e.target.value))} className="w-full accent-amber-600" />
                </div>
              </div>
            </>
          )}

          {activeTab === "profit-loss" && (
            <>
              <h3 className="text-sm font-bold text-gray-800">Profit & Loss Margins</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Cost Price (KES)</label>
                  <input type="number" value={costPrice} onChange={e => setCostPrice(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Selling Price (KES)</label>
                  <input type="number" value={sellingPrice} onChange={e => setSellingPrice(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border" />
                </div>
              </div>
            </>
          )}

          {activeTab === "tip" && (
            <>
              <h3 className="text-sm font-bold text-gray-800">Restaurant Bill Tip & Split</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Bill Amount (KES)</label>
                  <input type="number" value={billAmount} onChange={e => setBillAmount(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border font-bold" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-gray-500">Tip: {tipPercent}%</span>
                  <input type="range" min={0} max={40} value={tipPercent} onChange={(e) => setTipPercent(Number(e.target.value))} className="w-full accent-amber-600" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Split Between (People)</label>
                  <input type="number" min={1} value={splitPeople} onChange={e => setSplitPeople(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border" />
                </div>
              </div>
            </>
          )}

          {activeTab === "tax-vat" && (
            <>
              <h3 className="text-sm font-bold text-gray-800">Value Added Tax (VAT)</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Base Amount (KES)</label>
                  <input type="number" value={taxAmount} onChange={e => setTaxAmount(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border font-bold" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-gray-500">VAT Rate: {taxRate}%</span>
                  <div className="flex gap-2">
                    {[16, 8, 5, 0].map(val => (
                      <button
                        key={val}
                        onClick={() => setTaxRate(val)}
                        className={`px-3 py-1 text-xs font-bold rounded ${taxRate === val ? 'bg-amber-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
                      >
                        {val}%
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === "loan-emi" && (
            <>
              <h3 className="text-sm font-bold text-gray-800">Loan & EMI Parameters</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Loan Principal (KES)</label>
                  <input type="number" value={loanPrincipal} onChange={e => setLoanPrincipal(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border font-bold" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Interest Rate (% p.a.)</label>
                    <input type="number" value={loanInterestRate} onChange={e => setLoanInterestRate(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">Tenure (Months)</label>
                    <input type="number" value={loanDurationMonths} onChange={e => setLoanDurationMonths(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border" />
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Dynamic Outputs Panel */}
        <div className="p-5 bg-amber-50/50 border border-amber-100 rounded-2xl h-full flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-amber-800 uppercase tracking-wider">Calculation Outputs:</h3>

            {activeTab === "percentage" && (
              <div className="space-y-3 text-sm">
                <div className="bg-white p-3.5 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">{pVal1}% of {pVal2}</span>
                  <span className="text-xl font-extrabold text-amber-700">{calcPercentOf.toFixed(2)}</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">{pVal1} is what % of {pVal2}</span>
                  <span className="text-xl font-extrabold text-amber-700">{calcWhatPercent.toFixed(2)}%</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Change from {pChange1} to {pChange2}</span>
                  <span className={`text-xl font-extrabold ${calcPercentChange >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {calcPercentChange >= 0 ? "+" : ""}{calcPercentChange.toFixed(2)}%
                  </span>
                </div>
              </div>
            )}

            {activeTab === "discount" && (
              <div className="space-y-3 text-sm">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Savings Amount:</span>
                  <span className="text-2xl font-extrabold text-emerald-600">KES {discountSavings.toLocaleString()}</span>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Final Retail Price:</span>
                  <span className="text-2xl font-extrabold text-amber-700">KES {finalPrice.toLocaleString()}</span>
                </div>
              </div>
            )}

            {activeTab === "profit-loss" && (
              <div className="space-y-3 text-sm">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Outcome Status:</span>
                  <span className={`text-xl font-extrabold uppercase ${profitAmount >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {profitAmount >= 0 ? "PROFIT" : "LOSS"}
                  </span>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Amount (KES):</span>
                  <span className="text-2xl font-extrabold text-gray-800">KES {Math.abs(profitAmount).toLocaleString()}</span>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Margin Percentage:</span>
                  <span className={`text-2xl font-extrabold ${profitAmount >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {profitPercent.toFixed(2)}%
                  </span>
                </div>
              </div>
            )}

            {activeTab === "tip" && (
              <div className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white p-3 rounded-xl border border-amber-100">
                    <span className="block text-[10px] text-gray-400 font-bold uppercase">Total Tip</span>
                    <span className="text-lg font-bold text-gray-800">KES {tipAmountTotal.toLocaleString()}</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-amber-100">
                    <span className="block text-[10px] text-gray-400 font-bold uppercase">Grand Total</span>
                    <span className="text-lg font-bold text-gray-800">KES {billTotalWithTip.toLocaleString()}</span>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Tip Per Person:</span>
                  <span className="text-xl font-extrabold text-emerald-600">KES {tipPerPerson.toFixed(2)}</span>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Total Per Person:</span>
                  <span className="text-xl font-extrabold text-amber-700">KES {totalPerPerson.toFixed(2)}</span>
                </div>
              </div>
            )}

            {activeTab === "tax-vat" && (
              <div className="space-y-3 text-sm">
                <div className="bg-white p-4 rounded-xl border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">If KES {taxAmount.toLocaleString()} is TAX-EXCLUSIVE:</span>
                  <span className="block text-xs text-gray-500 mb-1">VAT adds KES {(taxAmount * taxRate / 100).toLocaleString()}</span>
                  <span className="text-lg font-bold text-amber-700">Total payable: KES {vatExclusiveTotal.toLocaleString()}</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">If KES {taxAmount.toLocaleString()} is TAX-INCLUSIVE:</span>
                  <span className="block text-xs text-gray-500 mb-1">Base Price: KES {vatInclusiveBase.toLocaleString()}</span>
                  <span className="text-lg font-bold text-emerald-600">VAT Component ({taxRate}%): KES {vatInclusiveTax.toLocaleString()}</span>
                </div>
              </div>
            )}

            {activeTab === "loan-emi" && (
              <div className="space-y-3 text-sm">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-amber-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Monthly Loan EMI Payment:</span>
                  <span className="text-2xl font-extrabold text-amber-700">KES {emiVal.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white p-3 rounded-xl border border-amber-100">
                    <span className="block text-[10px] text-gray-400 font-bold uppercase">Interest Component</span>
                    <span className="text-sm font-bold text-rose-500">KES {totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-amber-100">
                    <span className="block text-[10px] text-gray-400 font-bold uppercase">Total Repayment</span>
                    <span className="text-sm font-bold text-gray-800">KES {totalPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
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
