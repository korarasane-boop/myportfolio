// Fond d'écran des modes iPhone et Desktop : collines dégradées blush → rose → cacao.
export function Wall({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} style={{ background: "linear-gradient(180deg,var(--blush50),var(--blush) 45%,var(--rose))" }} aria-hidden="true">
      <span className="absolute rounded-full" style={{ left: "60%", top: "8%", width: "50%", aspectRatio: "1", background: "rgb(242 196 186/.4)", filter: "blur(60px)" }} />
      <span className="absolute rounded-full" style={{ left: "-20%", top: "25%", width: "60%", aspectRatio: "1", background: "rgb(242 196 186/.3)", filter: "blur(60px)" }} />
      <span className="absolute rounded-[50%]" style={{ left: "-35%", top: "60%", width: "110%", height: "60%", background: "rgb(176 80 62/.85)" }} />
      <span className="absolute rounded-[50%]" style={{ left: "30%", top: "70%", width: "125%", height: "70%", background: "rgb(232 165 152/.7)" }} />
      <span className="absolute rounded-[50%]" style={{ left: "-15%", top: "84%", width: "140%", height: "77%", background: "rgb(20 13 14/.9)" }} />
    </div>
  );
}
