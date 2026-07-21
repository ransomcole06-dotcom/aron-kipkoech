import React, { useState } from "react";
import { Scale, RefreshCw } from "lucide-react";

interface UnitToolsProps {
  toolId: string;
}

export const UnitTools: React.FC<UnitToolsProps> = ({ toolId }) => {
  const [activeUnitTab, setActiveUnitTab] = useState<"length" | "weight" | "temp" | "area-vol" | "physics-data">("length");

  const [inputValue, setInputValue] = useState(1);
  const [sourceUnit, setSourceUnit] = useState("m");
  const [targetUnit, setTargetUnit] = useState("cm");

  // Conversion definitions (base multipliers relative to a base standard)
  const lengthFactors: Record<string, number> = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    inch: 0.0254,
    feet: 0.3048,
    yard: 0.9144,
    mile: 1609.34
  };

  const weightFactors: Record<string, number> = {
    mg: 0.001,
    g: 1,
    kg: 1000,
    lb: 453.592,
    oz: 28.3495,
    stone: 6350.29
  };

  const areaFactors: Record<string, number> = {
    "sq-m": 1,
    hectare: 10000,
    acre: 4046.86,
    "sq-ft": 0.092903,
    "sq-km": 1000000
  };

  const volumeFactors: Record<string, number> = {
    ml: 0.001,
    liter: 1,
    gallon: 3.78541,
    cup: 0.236588,
    "cubic-m": 1000
  };

  const speedFactors: Record<string, number> = {
    "m/s": 1,
    "km/h": 0.277778,
    mph: 0.44704,
    knots: 0.514444
  };

  const pressureFactors: Record<string, number> = {
    Pa: 1,
    bar: 100000,
    psi: 6894.76,
    atm: 101325
  };

  const energyFactors: Record<string, number> = {
    Joules: 1,
    Calories: 4.184,
    kWh: 3600000,
    BTU: 1055.06
  };

  const dataFactors: Record<string, number> = {
    Bytes: 1,
    KB: 1024,
    MB: 1024 * 1024,
    GB: 1024 * 1024 * 1024,
    TB: 1024 * 1024 * 1024 * 1024,
    PB: 1024 * 1024 * 1024 * 1024 * 1024
  };

  // Convert handlers
  const handleTabChange = (tab: any, defaultSource: string, defaultTarget: string) => {
    setActiveUnitTab(tab);
    setSourceUnit(defaultSource);
    setTargetUnit(defaultTarget);
  };

  const performConversion = () => {
    if (activeUnitTab === "length") {
      const valInMeters = inputValue * (lengthFactors[sourceUnit] || 1);
      return valInMeters / (lengthFactors[targetUnit] || 1);
    }
    if (activeUnitTab === "weight") {
      const valInGrams = inputValue * (weightFactors[sourceUnit] || 1);
      return valInGrams / (weightFactors[targetUnit] || 1);
    }
    if (activeUnitTab === "temp") {
      // Celsius base formulas
      let tempInC = inputValue;
      if (sourceUnit === "F") tempInC = ((inputValue - 32) * 5) / 9;
      if (sourceUnit === "K") tempInC = inputValue - 273.15;

      if (targetUnit === "C") return tempInC;
      if (targetUnit === "F") return (tempInC * 9) / 5 + 32;
      if (targetUnit === "K") return tempInC + 273.15;
    }
    if (activeUnitTab === "area-vol") {
      // Area or Volume check
      if (sourceUnit.includes("sq-") || sourceUnit === "hectare" || sourceUnit === "acre") {
        const valInSqM = inputValue * (areaFactors[sourceUnit] || 1);
        return valInSqM / (areaFactors[targetUnit] || 1);
      } else {
        const valInLiters = inputValue * (volumeFactors[sourceUnit] || 1);
        return valInLiters / (volumeFactors[targetUnit] || 1);
      }
    }
    if (activeUnitTab === "physics-data") {
      // Check which kind of conversion
      if (sourceUnit === "m/s" || sourceUnit === "km/h" || sourceUnit === "mph" || sourceUnit === "knots") {
        const valInMs = inputValue * (speedFactors[sourceUnit] || 1);
        return valInMs / (speedFactors[targetUnit] || 1);
      } else if (sourceUnit === "Pa" || sourceUnit === "bar" || sourceUnit === "psi" || sourceUnit === "atm") {
        const valInPa = inputValue * (pressureFactors[sourceUnit] || 1);
        return valInPa / (pressureFactors[targetUnit] || 1);
      } else if (sourceUnit === "Joules" || sourceUnit === "Calories" || sourceUnit === "kWh" || sourceUnit === "BTU") {
        const valInJ = inputValue * (energyFactors[sourceUnit] || 1);
        return valInJ / (energyFactors[targetUnit] || 1);
      } else {
        const valInBytes = inputValue * (dataFactors[sourceUnit] || 1);
        return valInBytes / (dataFactors[targetUnit] || 1);
      }
    }
    return inputValue;
  };

  const convertedResult = performConversion();

  return (
    <div className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center space-x-3">
        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
          <Scale className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Unit Conversions Hub</h2>
          <p className="text-sm text-gray-500">Fast multi-metric converter for weight, length, temperature, physics pressures, and digital storage bytes.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 border-b border-gray-100 scrollbar-thin">
        <button
          onClick={() => handleTabChange("length", "m", "cm")}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeUnitTab === "length" ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-500"}`}
        >
          Length
        </button>
        <button
          onClick={() => handleTabChange("weight", "kg", "g")}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeUnitTab === "weight" ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-500"}`}
        >
          Weight & Mass
        </button>
        <button
          onClick={() => handleTabChange("temp", "C", "F")}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeUnitTab === "temp" ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-500"}`}
        >
          Temperature
        </button>
        <button
          onClick={() => handleTabChange("area-vol", "hectare", "acre")}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeUnitTab === "area-vol" ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-500"}`}
        >
          Area & Volume
        </button>
        <button
          onClick={() => handleTabChange("physics-data", "GB", "MB")}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${activeUnitTab === "physics-data" ? "bg-blue-600 text-white" : "bg-gray-50 text-gray-500"}`}
        >
          Physics & Storage Data
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Conversion Inputs */}
        <div className="p-5 bg-gray-50 border border-gray-100 rounded-2xl space-y-4">
          <h3 className="text-sm font-bold text-gray-800">Parameters</h3>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5">Input Value</label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(Number(e.target.value))}
              className="w-full p-3 bg-white border border-gray-200 rounded-xl font-bold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Convert From</label>
              <select
                value={sourceUnit}
                onChange={(e) => setSourceUnit(e.target.value)}
                className="w-full p-2.5 bg-white border rounded-xl text-sm font-bold text-gray-700"
              >
                {activeUnitTab === "length" && (
                  <>
                    <option value="mm">Millimeters (mm)</option>
                    <option value="cm">Centimeters (cm)</option>
                    <option value="m">Meters (m)</option>
                    <option value="km">Kilometers (km)</option>
                    <option value="inch">Inches</option>
                    <option value="feet">Feet</option>
                    <option value="yard">Yards</option>
                    <option value="mile">Miles</option>
                  </>
                )}
                {activeUnitTab === "weight" && (
                  <>
                    <option value="mg">Milligrams (mg)</option>
                    <option value="g">Grams (g)</option>
                    <option value="kg">Kilograms (kg)</option>
                    <option value="lb">Pounds (lb)</option>
                    <option value="oz">Ounces (oz)</option>
                    <option value="stone">Stones</option>
                  </>
                )}
                {activeUnitTab === "temp" && (
                  <>
                    <option value="C">Celsius (°C)</option>
                    <option value="F">Fahrenheit (°F)</option>
                    <option value="K">Kelvin (K)</option>
                  </>
                )}
                {activeUnitTab === "area-vol" && (
                  <>
                    <option disabled className="font-bold text-gray-400">--- AREA ---</option>
                    <option value="sq-m">Square Meters (sq-m)</option>
                    <option value="hectare">Hectares</option>
                    <option value="acre">Acres</option>
                    <option value="sq-ft">Square Feet</option>
                    <option value="sq-km">Square Kilometers</option>
                    <option disabled className="font-bold text-gray-400">--- VOLUME ---</option>
                    <option value="ml">Milliliters (ml)</option>
                    <option value="liter">Liters (L)</option>
                    <option value="gallon">Gallons (US)</option>
                    <option value="cup">Cups</option>
                    <option value="cubic-m">Cubic Meters</option>
                  </>
                )}
                {activeUnitTab === "physics-data" && (
                  <>
                    <option disabled className="font-bold text-gray-400">--- DATA STORAGE ---</option>
                    <option value="Bytes">Bytes</option>
                    <option value="KB">Kilobytes (KB)</option>
                    <option value="MB">Megabytes (MB)</option>
                    <option value="GB">Gigabytes (GB)</option>
                    <option value="TB">Terabytes (TB)</option>
                    <option value="PB">Petabytes (PB)</option>
                    <option disabled className="font-bold text-gray-400">--- PHYSICS ---</option>
                    <option value="m/s">Meters/sec (m/s)</option>
                    <option value="km/h">Kilometers/hour (km/h)</option>
                    <option value="mph">Miles/hour (mph)</option>
                    <option value="knots">Knots</option>
                    <option value="Pa">Pascal (Pa)</option>
                    <option value="bar">Bar</option>
                    <option value="psi">PSI (Pressure)</option>
                    <option value="atm">Atmosphere (atm)</option>
                    <option value="Joules">Joules</option>
                    <option value="Calories">Calories</option>
                    <option value="kWh">Kilowatt Hours (kWh)</option>
                    <option value="BTU">BTU</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1">Convert To</label>
              <select
                value={targetUnit}
                onChange={(e) => setTargetUnit(e.target.value)}
                className="w-full p-2.5 bg-white border rounded-xl text-sm font-bold text-gray-700"
              >
                {activeUnitTab === "length" && (
                  <>
                    <option value="cm">Centimeters (cm)</option>
                    <option value="mm">Millimeters (mm)</option>
                    <option value="m">Meters (m)</option>
                    <option value="km">Kilometers (km)</option>
                    <option value="inch">Inches</option>
                    <option value="feet">Feet</option>
                    <option value="yard">Yards</option>
                    <option value="mile">Miles</option>
                  </>
                )}
                {activeUnitTab === "weight" && (
                  <>
                    <option value="g">Grams (g)</option>
                    <option value="mg">Milligrams (mg)</option>
                    <option value="kg">Kilograms (kg)</option>
                    <option value="lb">Pounds (lb)</option>
                    <option value="oz">Ounces (oz)</option>
                    <option value="stone">Stones</option>
                  </>
                )}
                {activeUnitTab === "temp" && (
                  <>
                    <option value="F">Fahrenheit (°F)</option>
                    <option value="C">Celsius (°C)</option>
                    <option value="K">Kelvin (K)</option>
                  </>
                )}
                {activeUnitTab === "area-vol" && (
                  <>
                    <option disabled className="font-bold text-gray-400">--- AREA ---</option>
                    <option value="acre">Acres</option>
                    <option value="sq-m">Square Meters (sq-m)</option>
                    <option value="hectare">Hectares</option>
                    <option value="sq-ft">Square Feet</option>
                    <option value="sq-km">Square Kilometers</option>
                    <option disabled className="font-bold text-gray-400">--- VOLUME ---</option>
                    <option value="liter">Liters (L)</option>
                    <option value="ml">Milliliters (ml)</option>
                    <option value="gallon">Gallons (US)</option>
                    <option value="cup">Cups</option>
                    <option value="cubic-m">Cubic Meters</option>
                  </>
                )}
                {activeUnitTab === "physics-data" && (
                  <>
                    <option disabled className="font-bold text-gray-400">--- DATA STORAGE ---</option>
                    <option value="MB">Megabytes (MB)</option>
                    <option value="Bytes">Bytes</option>
                    <option value="KB">Kilobytes (KB)</option>
                    <option value="GB">Gigabytes (GB)</option>
                    <option value="TB">Terabytes (TB)</option>
                    <option value="PB">Petabytes (PB)</option>
                    <option disabled className="font-bold text-gray-400">--- PHYSICS ---</option>
                    <option value="km/h">Kilometers/hour (km/h)</option>
                    <option value="m/s">Meters/sec (m/s)</option>
                    <option value="mph">Miles/hour (mph)</option>
                    <option value="knots">Knots</option>
                    <option value="Pa">Pascal (Pa)</option>
                    <option value="bar">Bar</option>
                    <option value="psi">PSI (Pressure)</option>
                    <option value="atm">Atmosphere (atm)</option>
                    <option value="Joules">Joules</option>
                    <option value="Calories">Calories</option>
                    <option value="kWh">Kilowatt Hours (kWh)</option>
                    <option value="BTU">BTU</option>
                  </>
                )}
              </select>
            </div>
          </div>
        </div>

        {/* Conversions Output */}
        <div className="p-5 bg-blue-50/50 border border-blue-100 rounded-2xl h-full flex flex-col justify-center text-center">
          <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Calculated Output:</span>
          <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-sm">
            <span className="text-xs text-gray-400 font-semibold block mb-1">{inputValue} {sourceUnit} equals</span>
            <span className="text-3xl font-extrabold text-blue-700 block my-1">
              {convertedResult.toLocaleString(undefined, { maximumFractionDigits: 6 })}
            </span>
            <span className="text-sm font-bold text-gray-700 uppercase tracking-wide">{targetUnit}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
