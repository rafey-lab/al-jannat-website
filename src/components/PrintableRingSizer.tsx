import { SIZE_MAPPINGS } from "./RingSizerModal";

export function PrintableRingSizer() {
  return (
    <div id="aura-luxe-printable-guide" className="hidden print:block bg-white text-[#1c1a17] p-8 max-w-[8.5in] mx-auto">
      {/* Brand Header */}
      <div className="text-center border-b-2 border-[#b69654] pb-4 mb-8">
        <h1 className="font-serif text-3xl font-bold uppercase tracking-widest text-[#1c1a17]">Aura Luxe</h1>
        <h2 className="text-xs tracking-[0.35em] uppercase text-[#b69654] font-semibold mt-1">
          Atelier &amp; Appraisal Ring Size Guide
        </h2>
      </div>

      {/* Instructions Box */}
      <div className="bg-[#faf9f6] border-l-4 border-[#b69654] p-5 mb-8 text-xs leading-relaxed text-stone-800">
        <h3 className="font-serif text-sm font-bold uppercase tracking-wider mb-2 text-[#1c1a17]">
          Calibration Instructions - Read First
        </h3>
        <ol className="list-decimal pl-4 space-y-1.5">
          <li>Before using the concentric circles below, you <strong>must verify print scale</strong>.</li>
          <li>Place a physical standard Credit Card or ID Card onto the dashed box below. Its physical size should match the dashed outline perfectly.</li>
          <li>Alternatively, use a regular metric ruler to ensure the Calibration Bar measures exactly <strong>85.6 millimeters</strong> (8.56 centimeters) wide.</li>
          <li>If the scale matches, place an existing ring that fits onto the matching circles below.</li>
          <li>The inner edge of your ring should align perfectly with the solid thin line of a circle to indicate your correct size.</li>
        </ol>
      </div>

      {/* Calibration Box */}
      <div className="border border-dashed border-[#b69654] p-6 mb-8 text-center bg-[#faf9f6]/40">
        <p className="font-semibold text-xs uppercase tracking-wider mb-3 text-[#1c1a17]">
          Standard Credit Card Scale Check (Width: 85.6 mm / 3.37 inches)
        </p>
        <div 
          style={{ width: "85.6mm", height: "53.98mm" }} 
          className="border-2 border-dashed border-[#b69654] mx-auto flex items-center justify-center text-xs uppercase tracking-wider text-[#b69654] font-medium bg-white"
        >
          Place Credit Card Here to Verify Scale
        </div>
        
        <div className="mt-6 font-semibold text-xs uppercase tracking-wider mb-3 text-[#1c1a17]">
          Metric Reference Ruler Bar
        </div>
        
        {/* Metric Ruler */}
        <div 
          style={{ width: "85.6mm", height: "24px" }} 
          className="border border-[#1c1a17] bg-[linear-gradient(90deg,#1c1a17_1px,transparent_1px)] bg-[size:10mm_15px] mx-auto relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-2 after:bg-[linear-gradient(90deg,#1c1a17_1px,transparent_1px)] after:bg-[size:1mm_6px]" 
        />
        <div style={{ width: "85.6mm" }} className="mx-auto mt-1 text-[8px] font-mono flex justify-between text-stone-500">
          <span>0mm</span>
          <span>10mm</span>
          <span>20mm</span>
          <span>30mm</span>
          <span>40mm</span>
          <span>50mm</span>
          <span>60mm</span>
          <span>70mm</span>
          <span>80mm</span>
          <span>85.6mm</span>
        </div>
      </div>

      {/* Circles Grid */}
      <div className="text-center mt-10">
        <h3 className="font-serif text-lg font-bold uppercase tracking-wider border-b border-stone-200 pb-2 mb-8 text-[#1c1a17]">
          Atelier Diameters &amp; Concentric Ring Circles
        </h3>
        <div className="grid grid-cols-5 gap-y-12 gap-x-6 justify-items-center items-end max-w-full">
          {SIZE_MAPPINGS.filter(m => ["4", "5", "6", "7", "8", "9", "10", "11", "12", "13"].includes(m.us)).map((m) => {
            // 1mm = 3.779527559 px at exactly 96 DPI
            const widthInPx = m.diameter * 3.779527559;
            return (
              <div key={m.us} className="text-center flex flex-col items-center justify-end">
                <div 
                  style={{ width: `${widthInPx}px`, height: `${widthInPx}px` }}
                  className="border-2 border-[#1c1a17] rounded-full flex items-center justify-center bg-white"
                >
                  <span className="font-serif text-xs font-bold text-[#1c1a17]">US {m.us}</span>
                </div>
                <p className="text-[9px] text-stone-500 uppercase tracking-wider mt-2.5 font-mono font-bold">{m.diameter} mm</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="text-center text-xs text-stone-500 mt-14 border-t border-stone-200 pt-5">
        <p className="font-serif font-bold text-[#1c1a17] uppercase tracking-widest text-[11px]">✦ Aura Luxe Fine Jewelry Atelier • 5th Ave, New York ✦</p>
        <p className="text-[10px] text-stone-400 mt-1 max-w-md mx-auto">
          This template prints approximate sizes based on GIA standard dimensions. Ensure printer settings are scaled exactly to 100% (No margin cropping).
        </p>
      </div>
    </div>
  );
}
