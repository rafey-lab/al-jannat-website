import { useState, useEffect, useRef } from "react";
import {
  X,
  CreditCard,
  Printer,
  Sparkles,
  Info,
  ChevronRight,
  Maximize2,
  RefreshCw,
  HelpCircle,
  FileDown
} from "lucide-react";

export interface SizingStandard {
  us: string;
  uk: string;
  europe: string;
  japan: string;
  china: string;
  diameter: number;
  circumference: number;
}

// Official standard size mappings (US sizes 3 to 13 including half sizes)
export const SIZE_MAPPINGS: SizingStandard[] = [
  { us: "3", uk: "F", europe: "44", japan: "4", china: "4", diameter: 14.1, circumference: 44.2 },
  { us: "3.5", uk: "G", europe: "45.5", japan: "5.5", china: "5.5", diameter: 14.5, circumference: 45.5 },
  { us: "4", uk: "H", europe: "46.8", japan: "7", china: "7", diameter: 14.9, circumference: 46.8 },
  { us: "4.5", uk: "I", europe: "48", japan: "8", china: "8", diameter: 15.3, circumference: 48.0 },
  { us: "5", uk: "J 1/2", europe: "49", japan: "9", china: "9", diameter: 15.7, circumference: 49.3 },
  { us: "5.5", uk: "K 1/2", europe: "50.6", japan: "10", china: "10", diameter: 16.1, circumference: 50.6 },
  { us: "6", uk: "L 1/2", europe: "51.8", japan: "11.5", china: "11.5", diameter: 16.5, circumference: 51.8 },
  { us: "6.5", uk: "M 1/2", europe: "53.1", japan: "13", china: "13", diameter: 16.9, circumference: 53.1 },
  { us: "7", uk: "O", europe: "54.4", japan: "14", china: "14", diameter: 17.3, circumference: 54.4 },
  { us: "7.5", uk: "P", europe: "55.6", japan: "15", china: "15", diameter: 17.7, circumference: 55.6 },
  { us: "8", uk: "Q", europe: "56.9", japan: "16", china: "16", diameter: 18.1, circumference: 56.9 },
  { us: "8.5", uk: "R 1/2", europe: "58.1", japan: "17", china: "17", diameter: 18.5, circumference: 58.1 },
  { us: "9", uk: "S 1/2", europe: "59.4", japan: "18", china: "18", diameter: 19.0, circumference: 59.7 },
  { us: "9.5", uk: "T 1/2", europe: "60.9", japan: "19", china: "19", diameter: 19.4, circumference: 60.9 },
  { us: "10", uk: "U 1/2", europe: "62.2", japan: "20", china: "20", diameter: 19.8, circumference: 62.2 },
  { us: "10.5", uk: "W", europe: "63.5", japan: "22", china: "22", diameter: 20.2, circumference: 63.5 },
  { us: "11", uk: "X", europe: "64.7", japan: "23", china: "23", diameter: 20.6, circumference: 64.7 },
  { us: "11.5", uk: "Y", europe: "65.9", japan: "24", china: "24", diameter: 21.0, circumference: 65.9 },
  { us: "12", uk: "Z", europe: "67.2", japan: "25", china: "25", diameter: 21.4, circumference: 67.2 },
  { us: "12.5", uk: "Z+1", europe: "68.5", japan: "26", china: "26", diameter: 21.8, circumference: 68.5 },
  { us: "13", uk: "Z+2", europe: "69.7", japan: "27", china: "27", diameter: 22.2, circumference: 69.7 }
];

interface RingSizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSize?: string;
}

export function RingSizerModal({ isOpen, onClose, initialSize }: RingSizerModalProps) {
  const [activeTab, setActiveTab] = useState<"screen" | "calc" | "charts">("screen");
  
  // Interactive circle sizing states
  // Initial estimate of screen PPI (Pixels Per Millimeter). Averaged around 3.8 px per millimeter on most screens.
  const [ppi, setPpi] = useState<number>(3.78); 
  const [targetDiameter, setTargetDiameter] = useState<number>(17.3); // US Size 7 (17.3mm)
  const [isCalibrating, setIsCalibrating] = useState<boolean>(false);
  const [cardWidthPx, setCardWidthPx] = useState<number>(323.5); // 85.6 mm * 3.78 px/mm

  // Calculator inputs
  const [calcMode, setCalcMode] = useState<"diameter" | "circumference" | "us_convert">("diameter");
  const [diameterInput, setDiameterInput] = useState<string>("17.3");
  const [circumInput, setCircumInput] = useState<string>("54.4");
  const [selectedConvertSize, setSelectedConvertSize] = useState<string>("7");
  const [calculatedResult, setCalculatedResult] = useState<SizingStandard | null>(null);

  // Sync state with slider on card width Calibration
  useEffect(() => {
    if (isCalibrating) {
      // standard credit card: 85.6 mm
      const calculatedPpi = cardWidthPx / 85.6;
      setPpi(calculatedPpi);
    }
  }, [cardWidthPx, isCalibrating]);

  // Handle calculator outputs
  useEffect(() => {
    if (calcMode === "diameter") {
      const numericVal = parseFloat(diameterInput);
      if (!isNaN(numericVal) && numericVal > 0) {
        // find closest mapping based on diameter
        const sorted = [...SIZE_MAPPINGS].sort((a, b) => 
          Math.abs(a.diameter - numericVal) - Math.abs(b.diameter - numericVal)
        );
        setCalculatedResult(sorted[0]);
      } else {
        setCalculatedResult(null);
      }
    } else if (calcMode === "circumference") {
      const numericVal = parseFloat(circumInput);
      if (!isNaN(numericVal) && numericVal > 0) {
        // find closest mapping based on circumference
        const sorted = [...SIZE_MAPPINGS].sort((a, b) => 
          Math.abs(a.circumference - numericVal) - Math.abs(b.circumference - numericVal)
        );
        setCalculatedResult(sorted[0]);
      } else {
        setCalculatedResult(null);
      }
    } else if (calcMode === "us_convert") {
      const found = SIZE_MAPPINGS.find(m => m.us === selectedConvertSize);
      if (found) {
        setCalculatedResult(found);
      } else {
        setCalculatedResult(null);
      }
    }
  }, [calcMode, diameterInput, circumInput, selectedConvertSize]);

  // Adjust on-screen ring size based on target US size
  const handleSelectOnScreenSize = (usSize: string) => {
    const found = SIZE_MAPPINGS.find(m => m.us === usSize);
    if (found) {
      setTargetDiameter(found.diameter);
    }
  };

  // Find dynamic US size based on current slider diameter
  const currentClosestSize = [...SIZE_MAPPINGS].sort((a, b) => 
    Math.abs(a.diameter - targetDiameter) - Math.abs(b.diameter - targetDiameter)
  )[0];

  // Printable guide generator
  const triggerPrintGuide = () => {
    try {
      window.print();
    } catch (error) {
      console.error("Error executing print guide:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1C1A17]/60 backdrop-blur-xs flex items-center justify-center p-4 print:hidden">
      <div 
        id="sizer-container"
        className="w-full max-w-2xl bg-[#FAF9F5] shadow-2xl relative border border-[#DFD8C8] flex flex-col max-h-[90vh]"
      >
        {/* Header decoration bar */}
        <div className="h-1 w-full bg-[#B69654]" />

        {/* Modal Header */}
        <div className="p-5 md:p-6 border-b border-[#EBE6DD] flex items-center justify-between">
          <div>
            <h3 className="font-serif text-lg md:text-xl uppercase tracking-widest font-bold text-[#1C1A17] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#B69654]" />
              <span>Sizing &amp; Fitting Center</span>
            </h3>
            <p className="text-[#7F7C73] text-[10px] md:text-xs tracking-wider uppercase font-sans mt-0.5">
              Aura Luxe Fine Jewels • GIA Standard Appraisal Chart
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 -mr-2 cursor-pointer bg-[#1C1A17] text-white hover:bg-[#B69654] transition-colors rounded-none"
            aria-label="Close Ring Sizer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-[#EBE6DD] bg-stone-50 overflow-x-auto">
          <button
            onClick={() => setActiveTab("screen")}
            className={`flex-1 min-w-[140px] py-3.5 text-center text-xs font-serif uppercase tracking-widest font-semibold border-b-2 transition-all ${
              activeTab === "screen"
                ? "border-[#1C1A17] text-[#1C1A17] bg-white font-bold"
                : "border-transparent text-[#7F7C73] hover:text-[#1C1A17]"
            }`}
          >
            1. On-Screen Sizer
          </button>
          <button
            onClick={() => setActiveTab("calc")}
            className={`flex-1 min-w-[140px] py-3.5 text-center text-xs font-serif uppercase tracking-widest font-semibold border-b-2 transition-all ${
              activeTab === "calc"
                ? "border-[#1C1A17] text-[#1C1A17] bg-white font-bold"
                : "border-transparent text-[#7F7C73] hover:text-[#1C1A17]"
            }`}
          >
            2. Calculator Converter
          </button>
          <button
            onClick={() => setActiveTab("charts")}
            className={`flex-1 min-w-[140px] py-3.5 text-center text-xs font-serif uppercase tracking-widest font-semibold border-b-2 transition-all ${
              activeTab === "charts"
                ? "border-[#1C1A17] text-[#1C1A17] bg-white font-bold"
                : "border-transparent text-[#7F7C73] hover:text-[#1C1A17]"
            }`}
          >
            3. Ring Size Chart
          </button>
        </div>

        {/* Modal content body */}
        <div className="flex-1 overflow-y-auto p-5 md:p-6 space-y-6">

          {/* TAB 1: ON-SCREEN INTERACTIVE SIZER */}
          {activeTab === "screen" && (
            <div className="space-y-6">
              <div className="bg-stone-50 border border-[#EBE6DD] p-4 text-xs font-sans text-stone-600 leading-relaxed md:flex md:items-center md:gap-4">
                <Info className="w-5 h-5 text-[#B69654] shrink-0 mb-2 md:mb-0" />
                <div>
                  <p className="font-semibold text-stone-800">How to use On-Screen Ring Match:</p>
                  <p>Place a physical ring belonging to you onto the golden sizing circle below. Use the slider to scale the circle until it fills the <strong>interior metal wall</strong> of your physical ring perfectly. Your size is calculated automatically.</p>
                </div>
              </div>

              {/* Sizing Center Stage */}
              <div className="flex flex-col md:flex-row items-center border border-[#EBE6DD] bg-white divide-y md:divide-y-0 md:divide-x divide-[#EBE6DD]">
                
                {/* Visual Ring Circle Stage */}
                <div className="w-full md:w-1/2 p-8 flex flex-col items-center justify-center min-h-[260px] bg-[#FAF9F5]/40">
                  <div className="relative flex items-center justify-center bg-stone-50 border border-stone-100 rounded-full w-48 h-48 shadow-inner">
                    {/* Ring Outer Line */}
                    <div 
                      className="border-2 border-[#B69654] rounded-full flex items-center justify-center transition-all duration-150"
                      style={{ 
                        width: `${targetDiameter * ppi}px`, 
                        height: `${targetDiameter * ppi}px` 
                      }}
                    >
                      {/* Measurement Info inside circle */}
                      <div className="text-center select-none bg-[#FAF9F5]/90 rounded-full px-2 py-1 shadow-xs border border-[#EBE6DD]">
                        <p className="font-serif text-sm font-bold text-[#1C1A17]">US Size {currentClosestSize.us}</p>
                        <p className="text-[9px] text-[#7F7C73] font-mono leading-none mt-0.5">{targetDiameter.toFixed(1)}mm ID</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 text-center">
                    <p className="text-[10px] text-[#7F7C73] uppercase tracking-wider font-semibold">Active Interactive Size</p>
                    <p className="text-sm font-serif text-[#1C1A17] font-bold mt-1">
                      US {currentClosestSize.us} (UK {currentClosestSize.uk} / EUR {currentClosestSize.europe})
                    </p>
                  </div>
                </div>

                {/* Sizing Interactive Sliders & Presets */}
                <div className="w-full md:w-1/2 p-6 space-y-5">
                  {/* Slider Control */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label htmlFor="diameter-slider" className="text-xs font-serif uppercase tracking-wider font-semibold text-[#1C1A17]">
                        Inner Diameter:
                      </label>
                      <span className="font-mono text-xs font-bold text-[#B69654] bg-[#B69654]/10 px-2 py-0.5">
                        {targetDiameter.toFixed(1)} mm
                      </span>
                    </div>
                    <input
                      id="diameter-slider"
                      type="range"
                      min="13.5"
                      max="23.0"
                      step="0.1"
                      value={targetDiameter}
                      onChange={(e) => setTargetDiameter(parseFloat(e.target.value))}
                      className="w-full accent-[#B69654] cursor-pointer h-1 bg-stone-200"
                    />
                    <div className="flex justify-between text-[10px] text-stone-400 font-mono">
                      <span>13.5mm (Size 2)</span>
                      <span>23.0mm (Size 14)</span>
                    </div>
                  </div>

                  {/* Standard Sizes Shortcut Presets Row */}
                  <div className="space-y-2">
                    <label className="text-xs font-serif uppercase tracking-wider font-semibold text-[#1C1A17] block">
                      Common Size Shortcuts:
                    </label>
                    <div className="grid grid-cols-5 gap-1.5">
                      {["5", "6", "7", "8", "9", "10", "11", "12"].map((sz) => {
                        const isMatch = currentClosestSize.us === sz;
                        return (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => handleSelectOnScreenSize(sz)}
                            className={`py-1 text-xs font-serif font-bold transition-all border ${
                              isMatch 
                                ? "bg-[#1C1A17] text-white border-[#1C1A17]" 
                                : "bg-white text-stone-800 border-[#EBE6DD] hover:border-stone-500 hover:bg-stone-50"
                            }`}
                          >
                            US {sz}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Interactive Calibration Panel */}
                  <div className="border border-[#EBE6DD] bg-stone-50 p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#B69654]">
                        ✦ True-To-Scale Calibration
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsCalibrating(!isCalibrating)}
                        className="text-[10px] font-sans underline text-[#1C1A17] hover:text-[#B69654] font-semibold"
                      >
                        {isCalibrating ? "Lock Calibration" : "Calibrate Screen PPI"}
                      </button>
                    </div>

                    {!isCalibrating ? (
                      <p className="text-[10px] text-stone-500 leading-tight">
                        Screen measurements are standard general outputs. For absolute millimeter accuracy, open calibration to match standard sizing cards.
                      </p>
                    ) : (
                      <div className="space-y-3 pt-1 border-t border-dashed border-[#DFD8C8]">
                        <p className="text-[10px] font-sans text-stone-600 leading-tight">
                          Position any standard Credit Card / ID card on top of this outline. Drag the slider below until the golden reference box perfectly aligns with the length of your physical card.
                        </p>
                        
                        {/* On-screen visual box matching card */}
                        <div className="flex justify-center py-2 bg-white border border-[#EBE6DD]">
                          <div 
                            style={{ width: `${cardWidthPx}px` }} 
                            className="h-10 border border-dashed border-[#B69654] bg-[#B69654]/5 flex items-center justify-center text-[9px] uppercase tracking-wider text-[#B69654] font-medium"
                          >
                            Physical Card Width Standard (85.6 mm)
                          </div>
                        </div>

                        {/* Card Width Slider */}
                        <div className="space-y-1">
                          <input
                            type="range"
                            min="240"
                            max="420"
                            step="1.0"
                            value={cardWidthPx}
                            onChange={(e) => setCardWidthPx(parseFloat(e.target.value))}
                            className="w-full accent-[#1C1A17] cursor-pointer h-1"
                          />
                          <div className="flex justify-between text-[8px] font-mono text-stone-400">
                            <span>Lower DPI</span>
                            <span>Currently Calibrated PPI: {ppi.toFixed(2)} px/mm</span>
                            <span>Higher DPI</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setIsCalibrating(false)}
                          className="w-full py-1.5 bg-[#1C1A17] text-white text-[9px] uppercase tracking-widest hover:bg-[#B69654]"
                        >
                          Confirm &amp; Scale Circle
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}


          {/* TAB 2: METRIC & IMPERIAL CALCULATOR */}
          {activeTab === "calc" && (
            <div className="space-y-6">
              <div className="flex bg-[#FAF9F5] border border-[#DFD8C8] p-1.5 divide-x divide-[#EBE6DD]">
                <button
                  type="button"
                  onClick={() => setCalcMode("diameter")}
                  className={`flex-1 py-2 text-center text-[10px] font-serif uppercase tracking-wider font-semibold transition-all ${
                    calcMode === "diameter" ? "text-[#B69654] font-bold" : "text-stone-500 hover:text-stone-800"
                  }`}
                >
                  By Diameter (mm)
                </button>
                <button
                  type="button"
                  onClick={() => setCalcMode("circumference")}
                  className={`flex-1 py-2 text-center text-[10px] font-serif uppercase tracking-wider font-semibold transition-all ${
                    calcMode === "circumference" ? "text-[#B69654] font-bold" : "text-stone-500 hover:text-stone-800"
                  }`}
                >
                  By Circumference (mm)
                </button>
                <button
                  type="button"
                  onClick={() => setCalcMode("us_convert")}
                  className={`flex-1 py-2 text-center text-[10px] font-serif uppercase tracking-wider font-semibold transition-all ${
                    calcMode === "us_convert" ? "text-[#B69654] font-bold" : "text-stone-500 hover:text-stone-800"
                  }`}
                >
                  Convert Sizes
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                {/* Inputs card column */}
                <div className="border border-[#EBE6DD] bg-white p-5 space-y-4">
                  <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#1C1A17] border-b pb-2">
                    Dimension Sizing Tool
                  </h4>

                  {calcMode === "diameter" && (
                    <div className="space-y-2">
                      <label htmlFor="diameter-input" className="text-xs font-serif uppercase text-[#1C1A17] block">
                        Enter Inner Ring Diameter (mm):
                      </label>
                      <div className="relative">
                        <input
                          id="diameter-input"
                          type="number"
                          step="0.05"
                          min="10"
                          max="28"
                          value={diameterInput}
                          onChange={(e) => setDiameterInput(e.target.value)}
                          className="w-full bg-[#FAF9F5] border border-[#DFD8C8] p-3 text-xs focus:ring-1 focus:ring-[#B69654] outline-none font-bold font-mono"
                          placeholder="e.g. 16.5"
                        />
                        <span className="absolute right-3 top-3.5 text-stone-400 text-xxs font-mono uppercase">
                          Millimeters (mm)
                        </span>
                      </div>
                      <p className="text-[10px] text-stone-500 leading-relaxed font-light">
                        Use a calipers or precise physical ruler to check the widest inside straight line distance spanning your ring.
                      </p>
                    </div>
                  )}

                  {calcMode === "circumference" && (
                    <div className="space-y-2">
                      <label htmlFor="circumference-input" className="text-xs font-serif uppercase text-[#1C1A17] block">
                        Enter Finger Circumference (mm):
                      </label>
                      <div className="relative">
                        <input
                          id="circumference-input"
                          type="number"
                          step="0.1"
                          min="30"
                          max="90"
                          value={circumInput}
                          onChange={(e) => setCircumInput(e.target.value)}
                          className="w-full bg-[#FAF9F5] border border-[#DFD8C8] p-3 text-xs focus:ring-1 focus:ring-[#B69654] outline-none font-bold font-mono"
                          placeholder="e.g. 54.4"
                        />
                        <span className="absolute right-3 top-3.5 text-stone-400 text-xxs font-mono uppercase">
                          Millimeters (mm)
                        </span>
                      </div>
                      <p className="text-[10px] text-stone-500 leading-relaxed font-light">
                        Wrap a ribbon, non-elastic string, or clean strip of paper around the base of your finger. Mark overlapping lines and measure the length physically on a ruler.
                      </p>
                    </div>
                  )}

                  {calcMode === "us_convert" && (
                    <div className="space-y-2">
                      <label htmlFor="us-convert-select" className="text-xs font-serif uppercase text-[#1C1A17] block">
                        Select Standard US Ring Size:
                      </label>
                      <select
                        id="us-convert-select"
                        value={selectedConvertSize}
                        onChange={(e) => setSelectedConvertSize(e.target.value)}
                        className="w-full bg-[#FAF9F5] border border-[#DFD8C8] p-3 text-xs focus:ring-1 focus:ring-[#B69654] outline-none font-semibold font-serif"
                      >
                        {SIZE_MAPPINGS.map(sm => (
                          <option key={sm.us} value={sm.us}>US Size {sm.us} ({sm.diameter} mm)</option>
                        ))}
                      </select>
                      <p className="text-[10px] text-stone-500 leading-relaxed font-light">
                        Select a standard size to view absolute conversion codes across premium boutique ateliers internationally.
                      </p>
                    </div>
                  )}

                  {/* Quick measuring instructions accordion snippet */}
                  <div className="p-3 bg-stone-50 border border-[#EBE6DD] space-y-2">
                    <span className="text-[9px] uppercase font-bold tracking-widest text-stone-500 block">
                      ✦ Premium Sizing Guidelines
                    </span>
                    <ul className="list-disc pl-3 text-[10px] text-stone-500 leading-relaxed space-y-1">
                      <li>Measure your finger late in the afternoon when hands are warm.</li>
                      <li>Avoid physical measures right after cold drinks, heavy exercise, or hand work.</li>
                      <li>For heavy classic signet bands or comfort-fit wedding rings, we counsel selecting half-sizes up.</li>
                    </ul>
                  </div>
                </div>

                {/* Outputs card column */}
                <div className="bg-[#FAF9F5] border border-[#DFD8C8] p-5 space-y-4">
                  <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#B69654] border-b border-[#EBE6DD] pb-2">
                    Appraisal Sizing Result
                  </h4>

                  {calculatedResult ? (
                    <div className="space-y-4">
                      {/* Dominant Highlight Big Size */}
                      <div className="text-center py-4 bg-white border border-[#EBE6DD] shadow-xs">
                        <p className="text-[9px] uppercase tracking-widest text-[#7F7C73] font-bold">Standard US Ring Size</p>
                        <p className="text-4xl font-serif font-bold text-[#1C1A17] mt-1">US {calculatedResult.us}</p>
                        <p className="text-[10px] text-[#B69654] font-medium tracking-wide mt-1 uppercase font-serif">
                          Inner Diameter: {calculatedResult.diameter} mm
                        </p>
                      </div>

                      {/* Conversions List */}
                      <div className="space-y-2">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-stone-400 block">
                          International Equivalents
                        </span>
                        
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-white border border-stone-100 p-2 text-center rounded-xs">
                            <span className="block text-stone-400 text-[9px] uppercase">UK &amp; Australia</span>
                            <span className="font-bold font-serif text-stone-800">Size {calculatedResult.uk}</span>
                          </div>
                          <div className="bg-white border border-stone-100 p-2 text-center rounded-xs">
                            <span className="block text-stone-400 text-[9px] uppercase">Europe (Meters)</span>
                            <span className="font-bold font-serif text-stone-800">Size {calculatedResult.europe}</span>
                          </div>
                          <div className="bg-white border border-stone-100 p-2 text-center rounded-xs">
                            <span className="block text-stone-400 text-[9px] uppercase">Japan Ateliers</span>
                            <span className="font-bold font-serif text-stone-800">Size {calculatedResult.japan}</span>
                          </div>
                          <div className="bg-white border border-stone-100 p-2 text-center rounded-xs">
                            <span className="block text-stone-400 text-[9px] uppercase">China / India</span>
                            <span className="font-bold font-serif text-stone-800">Size {calculatedResult.china}</span>
                          </div>
                        </div>
                      </div>

                      {/* Finger Circumference verification */}
                      <div className="p-3 bg-white border border-[#EBE6DD] flex justify-between items-center text-xs text-[#1C1A17] font-serif">
                        <span className="text-stone-500">Perfect Circumference Fit:</span>
                        <span className="font-bold">{calculatedResult.circumference} mm</span>
                      </div>
                    </div>
                  ) : (
                    <div className="h-44 flex flex-col items-center justify-center text-center text-stone-400 font-sans">
                      <p>Enter clean measurements or choose a size shortcut to compute precision GIA outputs.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}


          {/* TAB 3: MASTER CONVERSION CHARTS */}
          {activeTab === "charts" && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#1C1A17]">
                  Atelier Sizing Master Index
                </h4>
                
                <button
                  type="button"
                  onClick={triggerPrintGuide}
                  className="flex items-center gap-1.5 text-[10px] md:text-xs font-serif uppercase tracking-widest text-white bg-[#1C1A17] hover:bg-[#B69654] px-3.5 py-2 transition-all font-semibold"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Download / Print PDF Guide</span>
                </button>
              </div>

              <div className="overflow-x-auto border border-[#EBE6DD] bg-white">
                <table className="w-full text-center border-collapse text-xs font-sans">
                  <thead>
                    <tr className="bg-[#FAF9F5] text-stone-700 border-b border-[#EBE6DD] uppercase font-medium tracking-wide text-[10px]">
                      <th className="py-2.5 px-2 text-left pl-4">US Size</th>
                      <th className="py-2.5 px-2">UK &amp; Aus</th>
                      <th className="py-2.5 px-2">Europe (mm)</th>
                      <th className="py-2.5 px-2">Japan</th>
                      <th className="py-2.5 px-2">Diameter (mm)</th>
                      <th className="py-2.5 px-2 pr-4 text-right">Circumference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EBE6DD] text-stone-600 font-medium">
                    {SIZE_MAPPINGS.filter(m => ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13"].includes(m.us)).map((sm) => {
                      const isCommon = ["5", "6", "7", "8", "9"].includes(sm.us);
                      return (
                        <tr 
                          key={sm.us} 
                          className={`hover:bg-amber-50/20 transition-colors ${
                            isCommon ? "text-[#1C1A17] bg-stone-50/50" : ""
                          }`}
                        >
                          <td className="py-2.5 px-2 text-left pl-4 font-serif font-bold text-[#B69654]">US {sm.us}</td>
                          <td className="py-2.5 px-2 font-mono">{sm.uk}</td>
                          <td className="py-2.5 px-2 font-mono">{sm.europe}</td>
                          <td className="py-2.5 px-2 font-mono">{sm.japan}</td>
                          <td className="py-2.5 px-2 font-mono text-stone-500">{sm.diameter} mm</td>
                          <td className="py-2.5 px-2 pr-4 text-right font-semibold text-stone-800 font-mono">{sm.circumference} mm</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* PDF downloadable feature info */}
              <div className="bg-[#FAF9F5] border border-[#DFD8C8] p-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="bg-[#1C1A17] text-[#FAF9F5] p-3 rounded-none">
                  <FileDown className="w-5 h-5 text-[#B69654]" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <p className="font-serif text-sm font-semibold text-stone-900 uppercase tracking-wide">
                    Need a physical measuring guide?
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5 max-w-md">
                    Our luxury PDF template contains concentric circle silhouettes to place rings physically, plus scale indicators to double-check printer calibration accuracy.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={triggerPrintGuide}
                  className="w-full sm:w-auto px-4 py-2 bg-[#B69654] hover:bg-[#1C1A17] text-white text-xs uppercase tracking-widest transition-all font-semibold"
                >
                  Download Guide
                </button>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-stone-50 border-t border-[#EBE6DD] flex justify-between items-center text-[10px] text-stone-400">
          <p className="flex items-center gap-1">
            <Info className="w-3.5 h-3.5 text-[#B69654]" />
            <span>Official GIA standard dimensions. Tolerances +/- 0.05 mm.</span>
          </p>
          <p className="hidden md:block">AURA Haute Joaillerie © 2026</p>
        </div>
      </div>
    </div>
  );
}
