import React, { useState } from "react";
import { Coins, PiggyBank, Briefcase, RefreshCw, Scale, DollarSign, Wallet } from "lucide-react";

interface FinanceToolsProps {
  toolId: string;
}

export const FinanceTools: React.FC<FinanceToolsProps> = ({ toolId }) => {
  const [activeFinanceTab, setActiveFinanceTab] = useState<"salary" | "interest" | "mortgage" | "currency" | "savings-budget">("salary");

  // Salary Calculator State (Kenyan Tax Model PAYE 2024/2026 guidelines)
  const [grossSalary, setGrossSalary] = useState(80000);
  const [personalRelief, setPersonalRelief] = useState(2400); // KES 2,400 per month
  const [insuranceRelief, setInsuranceRelief] = useState(0);

  // Interest state
  const [principal, setPrincipal] = useState(50000);
  const [interestRate, setInterestRate] = useState(10);
  const [years, setYears] = useState(5);
  const [compoundingFreq, setCompoundingFreq] = useState(12); // Monthly default
  const [monthlyContribution, setMonthlyContribution] = useState(2000);

  // Mortgage Calculator state
  const [homePrice, setHomePrice] = useState(5000000);
  const [downPayment, setDownPayment] = useState(1000000);
  const [mortgageRate, setMortgageRate] = useState(14); // Kenya standard mortgage rates are around 13-16%
  const [mortgageYears, setMortgageYears] = useState(15);

  // Currency Converter state
  const [exchangeAmount, setExchangeAmount] = useState(100);
  const [sourceCurrency, setSourceCurrency] = useState("USD");
  const [targetCurrency, setTargetCurrency] = useState("KES");

  // Inflation state
  const [inflationSum, setInflationSum] = useState(100000);
  const [inflationRate, setInflationRate] = useState(6.5); // Kenya average core inflation
  const [inflationYears, setInflationYears] = useState(10);

  // Commission state
  const [salesVolume, setSalesVolume] = useState(250000);
  const [commissionRate, setCommissionRate] = useState(5);
  const [flatBonus, setFlatBonus] = useState(5000);

  // Budget Calculator state
  const [budgetIncome, setBudgetIncome] = useState(50000);

  // --- Calculations ---

  // 1. Kenyan Salary calculation (Genuine PAYE slabs, NSSF, Housing Levy, SHIF/NHIF)
  const calculateKenyanSalary = () => {
    // 1. NSSF deduction (Standard 6% of pensionable pay, capped usually at 2,160 under recent rules)
    const nssf = Math.min(2160, grossSalary * 0.06);
    const taxableIncome = Math.max(0, grossSalary - nssf);

    // 2. PAYE Tax Slabs (Genuine Kenyan tax rates)
    // Slab 1: Up to 24,000 -> 10%
    // Slab 2: Next 8,333 (24,001 - 32,333) -> 25%
    // Slab 3: Next 467,667 (32,334 - 500,000) -> 30%
    // Slab 4: Next 300,000 (500,001 - 800,000) -> 32.5%
    // Slab 5: Above 800,000 -> 35%
    let calculatedTax = 0;
    let tempIncome = taxableIncome;

    if (tempIncome > 0) {
      const slab1 = Math.min(tempIncome, 24000);
      calculatedTax += slab1 * 0.10;
      tempIncome -= slab1;
    }
    if (tempIncome > 0) {
      const slab2 = Math.min(tempIncome, 8333);
      calculatedTax += slab2 * 0.25;
      tempIncome -= slab2;
    }
    if (tempIncome > 0) {
      const slab3 = Math.min(tempIncome, 467667);
      calculatedTax += slab3 * 0.30;
      tempIncome -= slab3;
    }
    if (tempIncome > 0) {
      const slab4 = Math.min(tempIncome, 300000);
      calculatedTax += slab4 * 0.325;
      tempIncome -= slab4;
    }
    if (tempIncome > 0) {
      calculatedTax += tempIncome * 0.35;
    }

    // Apply personal relief (standard KES 2,400)
    const netPAYETax = Math.max(0, calculatedTax - personalRelief - insuranceRelief);

    // 3. Social Health Insurance Fund (SHIF / NHIF replacement) - Standard 2.75% of gross income
    const shif = grossSalary * 0.0275;

    // 4. Affordable Housing Levy (AHL) - Standard 1.5% of gross salary
    const housingLevy = grossSalary * 0.015;

    // 5. Net Salary
    const netTakeHome = grossSalary - nssf - netPAYETax - shif - housingLevy;

    return {
      nssf,
      taxableIncome,
      payeRaw: calculatedTax,
      payeNet: netPAYETax,
      shif,
      housingLevy,
      totalDeductions: nssf + netPAYETax + shif + housingLevy,
      netTakeHome
    };
  };

  const salaryDetails = calculateKenyanSalary();

  // 2. Simple vs Compound Interest vs Investment (future value of deposits)
  const calcSimpleInterest = principal * (interestRate / 100) * years;
  const simpleTotal = principal + calcSimpleInterest;

  const r = interestRate / 100;
  const n = compoundingFreq;
  const t = years;
  const compoundTotalWithoutContributions = principal * Math.pow(1 + r / n, n * t);
  
  // Future Value of Annuity (Investment additions)
  let annuityTotal = 0;
  if (monthlyContribution > 0) {
    const monthlyRate = r / 12;
    const totalMonths = t * 12;
    annuityTotal = monthlyContribution * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate);
  }
  const totalInvestmentCompound = compoundTotalWithoutContributions + annuityTotal;
  const totalInvestedPrincipal = principal + (monthlyContribution * t * 12);
  const totalInterestEarned = totalInvestmentCompound - totalInvestedPrincipal;

  // 3. Mortgage Mortgage
  const mortgagePrincipal = Math.max(0, homePrice - downPayment);
  const mortgageMonthlyRate = mortgageRate / 12 / 100;
  const mortgageMonths = mortgageYears * 12;
  const mortgageMonthlyPayment = mortgageMonthlyRate > 0
    ? (mortgagePrincipal * mortgageMonthlyRate * Math.pow(1 + mortgageMonthlyRate, mortgageMonths)) / 
      (Math.pow(1 + mortgageMonthlyRate, mortgageMonths) - 1)
    : mortgagePrincipal / mortgageMonths;

  const mortgageTotalPay = mortgageMonthlyPayment * mortgageMonths;
  const mortgageInterestPay = mortgageTotalPay - mortgagePrincipal;

  // 4. Currency Exchange (Static authentic rates to KES)
  const ratesToKES: Record<string, number> = {
    USD: 129.50,
    EUR: 141.20,
    GBP: 167.80,
    UGX: 0.035,
    TZS: 0.049,
    KES: 1.0
  };

  const performConversion = () => {
    const amountInKES = exchangeAmount * (ratesToKES[sourceCurrency] || 1);
    const finalAmount = amountInKES / (ratesToKES[targetCurrency] || 1);
    return finalAmount;
  };

  const convertedResult = performConversion();

  // 5. Inflation
  const inflationFutureValue = inflationSum * Math.pow(1 + (inflationRate / 100), inflationYears);
  const inflationLossInPower = inflationSum / Math.pow(1 + (inflationRate / 100), inflationYears);

  // 6. Commission
  const calculatedCommission = (salesVolume * (commissionRate / 100)) + flatBonus;

  return (
    <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
          <Coins className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Kenyan Finance & Tax Hub</h2>
          <p className="text-sm text-gray-500">Calculate net salaries under PAYE & SHIF laws, mortgage schedules, currency exchanges, and compounding savings.</p>
        </div>
      </div>

      {/* Finance tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-gray-100 scrollbar-thin">
        {[
          { id: "salary", label: "PAYE Paycheck (Kenya)" },
          { id: "interest", label: "Interest & Investments" },
          { id: "mortgage", label: "Mortgage (Home Loans)" },
          { id: "currency", label: "Currency Exchange (KES)" },
          { id: "savings-budget", label: "Inflation & Budgeting" }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFinanceTab(tab.id as any)}
            className={`px-4 py-2 text-xs font-bold rounded-lg whitespace-nowrap transition-all ${
              activeFinanceTab === tab.id
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Input Parameters column */}
        <div className="lg:col-span-2 p-5 bg-gray-50 border border-gray-100 rounded-2xl space-y-5">
          {activeFinanceTab === "salary" && (
            <>
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-gray-800 flex items-center space-x-2">
                  <Briefcase className="w-4 h-4 text-emerald-500" />
                  <span>Gross Salary Income Parameters</span>
                </h3>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Gross Monthly Income (KES)</label>
                  <input
                    type="number"
                    value={grossSalary}
                    onChange={(e) => setGrossSalary(Number(e.target.value))}
                    className="w-full p-3 bg-white rounded-xl border font-bold text-gray-800"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold text-gray-500">
                  <div>
                    <label className="block mb-1">Monthly Personal Relief (KES)</label>
                    <input
                      type="number"
                      value={personalRelief}
                      onChange={(e) => setPersonalRelief(Number(e.target.value))}
                      className="w-full p-2.5 bg-white rounded-lg border font-bold text-gray-700"
                    />
                  </div>
                  <div>
                    <label className="block mb-1">Insurance Relief (KES)</label>
                    <input
                      type="number"
                      value={insuranceRelief}
                      onChange={(e) => setInsuranceRelief(Number(e.target.value))}
                      className="w-full p-2.5 bg-white rounded-lg border font-bold text-gray-700"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {activeFinanceTab === "interest" && (
            <>
              <h3 className="text-sm font-bold text-gray-800 flex items-center space-x-2">
                <PiggyBank className="w-4 h-4 text-emerald-500" />
                <span>Compound & Simple Interest Settings</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Initial Principal (KES)</label>
                  <input type="number" value={principal} onChange={e => setPrincipal(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-xl border font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Monthly Additions (Annuity KES)</label>
                  <input type="number" value={monthlyContribution} onChange={e => setMonthlyContribution(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-xl border" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Interest Rate (% p.a.)</label>
                  <input type="number" value={interestRate} onChange={e => setInterestRate(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-xl border" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Investment Period (Years)</label>
                  <input type="number" value={years} onChange={e => setYears(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-xl border" />
                </div>
              </div>
            </>
          )}

          {activeFinanceTab === "mortgage" && (
            <>
              <h3 className="text-sm font-bold text-gray-800">Mortgage & Home Financing</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Home Market Price (KES)</label>
                  <input type="number" value={homePrice} onChange={e => setHomePrice(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-xl border font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Down Payment (KES)</label>
                  <input type="number" value={downPayment} onChange={e => setDownPayment(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-xl border" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Mortgage Rate (% p.a.)</label>
                  <input type="number" value={mortgageRate} onChange={e => setMortgageRate(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-xl border" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Period (Years)</label>
                  <input type="number" value={mortgageYears} onChange={e => setMortgageYears(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-xl border" />
                </div>
              </div>
            </>
          )}

          {activeFinanceTab === "currency" && (
            <>
              <h3 className="text-sm font-bold text-gray-800">Currency Converter</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 mb-1">Exchange Amount</label>
                  <input type="number" value={exchangeAmount} onChange={e => setExchangeAmount(Number(e.target.value))} className="w-full p-3 bg-white rounded-xl border font-bold" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Source</label>
                    <select value={sourceCurrency} onChange={e => setSourceCurrency(e.target.value)} className="w-full p-2.5 bg-white rounded-xl border font-semibold">
                      <option value="USD">USD ($ United States)</option>
                      <option value="EUR">EUR (€ Euro)</option>
                      <option value="GBP">GBP (£ British Pound)</option>
                      <option value="UGX">UGX (Uganda Shilling)</option>
                      <option value="TZS">TZS (Tanzania Shilling)</option>
                      <option value="KES">KES (Kenya Shilling)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Target</label>
                    <select value={targetCurrency} onChange={e => setTargetCurrency(e.target.value)} className="w-full p-2.5 bg-white rounded-xl border font-semibold">
                      <option value="KES">KES (Kenya Shilling)</option>
                      <option value="USD">USD ($ United States)</option>
                      <option value="EUR">EUR (€ Euro)</option>
                      <option value="GBP">GBP (£ British Pound)</option>
                      <option value="UGX">UGX (Uganda Shilling)</option>
                      <option value="TZS">TZS (Tanzania Shilling)</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeFinanceTab === "savings-budget" && (
            <>
              <h3 className="text-sm font-bold text-gray-800">Inflation Adjusted Future Value</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold text-gray-500">
                <div>
                  <label className="block mb-1">Starting Sum (KES)</label>
                  <input type="number" value={inflationSum} onChange={e => setInflationSum(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-lg border font-bold" />
                </div>
                <div>
                  <label className="block mb-1">Inflation Rate (% p.a.)</label>
                  <input type="number" value={inflationRate} onChange={e => setInflationRate(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-lg border" />
                </div>
                <div>
                  <label className="block mb-1">Duration (Years)</label>
                  <input type="number" value={inflationYears} onChange={e => setInflationYears(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-lg border" />
                </div>
              </div>

              <hr className="border-gray-200 my-2" />

              <h3 className="text-sm font-bold text-gray-800">Sales Commission Calculator</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-semibold text-gray-500">
                <div>
                  <label className="block mb-1">Sales Volume (KES)</label>
                  <input type="number" value={salesVolume} onChange={e => setSalesVolume(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-lg border font-bold" />
                </div>
                <div>
                  <label className="block mb-1">Commission Rate (%)</label>
                  <input type="number" value={commissionRate} onChange={e => setCommissionRate(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-lg border" />
                </div>
                <div>
                  <label className="block mb-1">Flat Bonus (KES)</label>
                  <input type="number" value={flatBonus} onChange={e => setFlatBonus(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-lg border" />
                </div>
              </div>

              <hr className="border-gray-200 my-2" />

              <h3 className="text-sm font-bold text-gray-800">Quick Monthly Budget Planner</h3>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Monthly Income to Budget (KES)</label>
                <input type="number" value={budgetIncome} onChange={e => setBudgetIncome(Number(e.target.value))} className="w-full p-2.5 bg-white rounded-lg border font-bold" />
              </div>
            </>
          )}
        </div>

        {/* Output metrics column */}
        <div className="p-5 bg-emerald-50/50 border border-emerald-100 rounded-2xl h-full flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Financial Breakdown:</h3>

            {activeFinanceTab === "salary" && (
              <div className="space-y-3.5">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase">Net Paycheck Take-Home</span>
                  <span className="text-3xl font-extrabold text-emerald-600">KES {salaryDetails.netTakeHome.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 bg-white rounded border border-gray-100">
                    <span className="text-gray-500 font-semibold">PAYE Income Tax:</span>
                    <span className="font-bold text-gray-800">KES {salaryDetails.payeNet.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded border border-gray-100">
                    <span className="text-gray-500 font-semibold">SHIF Medical (2.75%):</span>
                    <span className="font-bold text-gray-800">KES {salaryDetails.shif.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded border border-gray-100">
                    <span className="text-gray-500 font-semibold">Housing Levy (1.5%):</span>
                    <span className="font-bold text-gray-800">KES {salaryDetails.housingLevy.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded border border-gray-100">
                    <span className="text-gray-500 font-semibold">NSSF Pension Contribution:</span>
                    <span className="font-bold text-gray-800">KES {salaryDetails.nssf.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <hr className="border-emerald-100" />
                  <div className="flex justify-between p-2 font-bold bg-white rounded border border-emerald-100 text-emerald-800">
                    <span>Total Deductions:</span>
                    <span>KES {salaryDetails.totalDeductions.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                </div>
              </div>
            )}

            {activeFinanceTab === "interest" && (
              <div className="space-y-3">
                <div className="bg-white p-3.5 rounded-xl border border-emerald-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-0.5">Investment Future Value</span>
                  <span className="text-2xl font-extrabold text-emerald-600">KES {totalInvestmentCompound.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-emerald-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-0.5">Total Contributions Saved</span>
                  <span className="text-lg font-bold text-gray-700">KES {totalInvestedPrincipal.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="bg-white p-3.5 rounded-xl border border-emerald-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-0.5">Interest Earnings</span>
                  <span className="text-lg font-extrabold text-emerald-700">KES {totalInterestEarned.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-emerald-100 text-xs">
                  <span className="block font-bold text-gray-400 uppercase mb-0.5">Simple Interest Alternate</span>
                  <span className="text-gray-700 font-bold">Total KES {simpleTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })} (Interest KES {calcSimpleInterest.toLocaleString()})</span>
                </div>
              </div>
            )}

            {activeFinanceTab === "mortgage" && (
              <div className="space-y-3.5 text-sm">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-100">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Monthly Mortgage Payment:</span>
                  <span className="text-2xl font-extrabold text-emerald-600">KES {mortgageMonthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
                <div className="space-y-2 text-xs font-semibold text-gray-500">
                  <div className="flex justify-between bg-white p-2 rounded border border-gray-100">
                    <span>Financed Amount:</span>
                    <span className="font-bold text-gray-800">KES {mortgagePrincipal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between bg-white p-2 rounded border border-gray-100">
                    <span>Interest Amount Paid:</span>
                    <span className="font-bold text-gray-800">KES {mortgageInterestPay.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                  <div className="flex justify-between bg-white p-2 rounded border border-gray-100">
                    <span>Total Cost over {mortgageYears} Years:</span>
                    <span className="font-bold text-gray-800">KES {mortgageTotalPay.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                  </div>
                </div>
              </div>
            )}

            {activeFinanceTab === "currency" && (
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-emerald-100 text-center">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase mb-1">Converted Sum ({targetCurrency})</span>
                  <span className="text-3xl font-extrabold text-emerald-600">
                    {targetCurrency === "KES" ? "KES" : targetCurrency} {convertedResult.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="p-3 bg-white border border-gray-100 rounded-xl text-xs space-y-2 text-gray-400 font-medium">
                  <p className="font-bold uppercase text-[10px] text-gray-400">Authentic Exchange Base (to 1 KES)</p>
                  <p>1 USD = KES {ratesToKES.USD}</p>
                  <p>1 GBP = KES {ratesToKES.GBP}</p>
                  <p>1 EUR = KES {ratesToKES.EUR}</p>
                </div>
              </div>
            )}

            {activeFinanceTab === "savings-budget" && (
              <div className="space-y-3">
                <div className="bg-white p-3 rounded-xl border border-emerald-100 text-xs">
                  <span className="block font-bold text-gray-400 uppercase mb-0.5">Inflation Adjustment ({inflationYears} Years)</span>
                  <p className="text-gray-700">Future Face Value needed: <span className="font-bold text-rose-500">KES {inflationFutureValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span></p>
                  <p className="text-gray-500">Today's buying power of future KES {inflationSum.toLocaleString()}: <span className="font-bold">KES {inflationLossInPower.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span></p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-emerald-100 text-xs">
                  <span className="block font-bold text-gray-400 uppercase mb-0.5">Sales Commission</span>
                  <p className="text-lg font-bold text-emerald-600">Total Payout: KES {calculatedCommission.toLocaleString()}</p>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-emerald-100 text-xs space-y-1.5">
                  <span className="block font-bold text-gray-400 uppercase">50 / 30 / 20 Budget Guidelines</span>
                  <div className="flex justify-between border-b border-gray-100 pb-1">
                    <span>Needs (50%):</span>
                    <span className="font-bold text-gray-700">KES {(budgetIncome * 0.5).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-1">
                    <span>Wants (30%):</span>
                    <span className="font-bold text-gray-700">KES {(budgetIncome * 0.3).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Savings/Invest (20%):</span>
                    <span className="font-bold text-emerald-600">KES {(budgetIncome * 0.2).toLocaleString()}</span>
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
