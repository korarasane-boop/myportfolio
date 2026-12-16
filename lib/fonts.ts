import { Inter, Instrument_Serif, JetBrains_Mono, Montserrat } from "next/font/google";

export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
export const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: "400", variable: "--font-jetbrains", display: "swap" });
// Signature « CreAItiveNOLIMIT » de l'intro : capitales larges et grasses
export const montserrat = Montserrat({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-sign", display: "swap" });
