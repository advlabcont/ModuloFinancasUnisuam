import React from "react";
import { motion } from "motion/react";
import { playOwlHoot } from "../utils/audio";

interface MascotProps {
  mood?: "idle" | "success" | "error" | "curious" | "talk";
  className?: string;
  size?: number;
  interactive?: boolean;
}

export default function MascotAlvine({
  mood = "idle",
  className = "",
  size = 150,
  interactive = true,
}: MascotProps) {
  const handleInteraction = () => {
    if (interactive) {
      playOwlHoot();
    }
  };

  // Define retro 3D palette for the Alvinegra (Black & White) owl
  const bodyBlackLeft = "#1e1e24";
  const bodyBlackRight = "#0e0e11";
  const bodyBlackTop = "#2e2e38";
  
  const bodyWhiteLeft = "#e5e7eb";
  const bodyWhiteRight = "#cbd5e1";
  const bodyWhiteTop = "#f9fafb";

  const neonOrange = "#f59e0b";
  const neonBlue = "#06b6d4"; // Cyan
  const neonPink = "#ec4899"; // Magenta

  return (
    <div
      onClick={handleInteraction}
      className={`relative flex flex-col items-center justify-center cursor-pointer select-none ${className}`}
      style={{ width: size, height: size }}
      title={interactive ? "Clique para ouvir Alvinegra!" : undefined}
    >
      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        animate={
          mood === "success"
            ? { y: [0, -15, 0], scale: [1, 1.05, 1] }
            : mood === "error"
            ? { x: [-5, 5, -5, 5, 0] }
            : { y: [0, -3, 0] }
        }
        transition={{
          duration: mood === "success" ? 0.6 : mood === "error" ? 0.4 : 3,
          repeat: mood === "idle" || mood === "talk" ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <defs>
          {/* Neon Glow Filters */}
          <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* Subtle drop shadow */}
          <filter id="drop-shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="6" stdDeviation="4" floodColor="#000" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Halo behind mascot on success */}
        {mood === "success" && (
          <circle cx="100" cy="100" r="85" fill="none" stroke={neonBlue} strokeWidth="2" strokeDasharray="6,4" filter="url(#neon-glow)" className="animate-spin" style={{ transformOrigin: "100px 100px", animationDuration: "12s" }} />
        )}

        {/* 3D Shadows & Grid Floor (Atari Space Theme) */}
        <ellipse cx="100" cy="180" rx="60" ry="12" fill="#000" opacity="0.6" />
        
        {/* 3D FEET (Voxel Cubes) */}
        {/* Left Foot Cube */}
        <g filter="url(#drop-shadow)">
          {/* Top face */}
          <polygon points="65,168 80,163 90,168 75,173" fill={neonOrange} />
          {/* Left face */}
          <polygon points="65,168 75,173 75,181 65,176" fill="#d97706" />
          {/* Right face */}
          <polygon points="75,173 90,168 90,176 75,181" fill="#b45309" />
        </g>
        {/* Right Foot Cube */}
        <g filter="url(#drop-shadow)">
          {/* Top face */}
          <polygon points="110,168 125,163 135,168 120,173" fill={neonOrange} />
          {/* Left face */}
          <polygon points="110,168 120,173 120,181 110,176" fill="#d97706" />
          {/* Right face */}
          <polygon points="120,173 135,168 135,176 120,181" fill="#b45309" />
        </g>

        {/* 3D VOXEL BODY (Layered cubes for volumetric look) */}
        {/* Outer Black Body (Voxel Base) */}
        <g filter="url(#drop-shadow)">
          {/* Body Top Back */}
          <polygon points="50,110 100,85 150,110 100,135" fill={bodyBlackTop} />
          {/* Body Left Face */}
          <polygon points="50,110 100,135 100,170 50,145" fill={bodyBlackLeft} />
          {/* Body Right Face */}
          <polygon points="100,135 150,110 150,145 100,170" fill={bodyBlackRight} />
        </g>

        {/* 3D VOXEL BELLY (White Inner Voxel Cube inserted on front) */}
        <g>
          {/* Belly Top */}
          <polygon points="70,120 100,105 130,120 100,135" fill={bodyWhiteTop} />
          {/* Belly Left Face */}
          <polygon points="70,120 100,135 100,163 70,148" fill={bodyWhiteLeft} />
          {/* Belly Right Face */}
          <polygon points="100,135 130,120 130,148 100,163" fill={bodyWhiteRight} />
        </g>

        {/* Voxel Feather Texture (Neon Green indicators of knowledge) */}
        <polygon points="95,128 100,125 105,128 100,131" fill="#22c55e" />
        <polygon points="88,138 93,135 98,138 93,141" fill="#22c55e" />
        <polygon points="102,138 107,135 112,138 107,141" fill="#22c55e" />

        {/* 3D VOXEL HEAD (Main cube) */}
        <g filter="url(#drop-shadow)">
          {/* Head Top face */}
          <polygon points="40,65 100,35 160,65 100,95" fill={bodyBlackTop} />
          {/* Head Left Face */}
          <polygon points="40,65 100,95 100,118 40,88" fill={bodyBlackLeft} />
          {/* Head Right Face */}
          <polygon points="100,95 160,65 160,88 100,118" fill={bodyBlackRight} />
        </g>

        {/* 3D Horns/Tufts (Voxel triangular prisms) */}
        {/* Left Tuft */}
        <g>
          <polygon points="45,47 65,37 55,52" fill={bodyBlackLeft} />
          <polygon points="65,37 75,52 55,52" fill={bodyBlackTop} />
        </g>
        {/* Right Tuft */}
        <g>
          <polygon points="135,37 155,47 145,52" fill={bodyBlackRight} />
          <polygon points="125,52 135,37 145,52" fill={bodyBlackTop} />
        </g>

        {/* 3D ANAGLYPH RETRO EYEWEAR (Atari/Arcade Vibe) */}
        {/* Left Voxel Lens (Glowing Cyan) */}
        <g filter="url(#neon-glow)">
          <polygon points="52,72 82,58 92,67 62,81" fill={neonBlue} opacity="0.85" />
          <rect x="58" y="65" width="18" height="12" fill="none" stroke="#fff" strokeWidth="2.5" />
        </g>
        {/* Right Voxel Lens (Glowing Magenta/Pink) */}
        <g filter="url(#neon-glow)">
          <polygon points="108,67 118,58 148,72 138,81" fill={neonPink} opacity="0.85" />
          <rect x="124" y="65" width="18" height="12" fill="none" stroke="#fff" strokeWidth="2.5" />
        </g>
        {/* Glasses bridge & temple bars (blocky gold) */}
        <polygon points="92,67 100,63 108,67 100,70" fill="#f59e0b" />
        <line x1="40" y1="70" x2="52" y2="72" stroke="#f59e0b" strokeWidth="3" />
        <line x1="160" y1="70" x2="148" y2="72" stroke="#f59e0b" strokeWidth="3" />

        {/* Retro Glowing Eyes inside the 3D lenses */}
        <circle cx="67" cy="71" r="3.5" fill="#fff" filter="url(#neon-glow)" />
        <circle cx="133" cy="71" r="3.5" fill="#fff" filter="url(#neon-glow)" />

        {/* 3D BEAK (Gold triangular pyramid) */}
        <polygon points="94,84 106,84 100,98" fill="#d97706" />
        <polygon points="100,98 106,84 100,82" fill="#b45309" />

        {/* 3D WINGS (Voxel Plates) */}
        {/* Left Wing */}
        <motion.g
          animate={
            mood === "success"
              ? { rotate: [0, -25, 0] }
              : mood === "talk"
              ? { rotate: [0, -10, 0] }
              : { rotate: 0 }
          }
          style={{ transformOrigin: "42px 105px" }}
          transition={{ duration: 0.5, repeat: mood === "talk" ? Infinity : 0 }}
        >
          {/* 3D edge wing design */}
          <polygon points="42,105 25,115 30,135 45,125" fill={bodyBlackLeft} />
          <polygon points="25,115 15,130 20,145 30,135" fill={bodyBlackRight} />
          <polygon points="42,105 45,125 45,135 42,115" fill={bodyBlackTop} />
        </motion.g>
        {/* Right Wing */}
        <motion.g
          animate={
            mood === "success"
              ? { rotate: [0, 25, 0] }
              : mood === "talk" || mood === "curious"
              ? { rotate: [0, 10, 0] }
              : { rotate: 0 }
          }
          style={{ transformOrigin: "158px 105px" }}
          transition={{ duration: 0.5, repeat: mood === "talk" ? Infinity : 0 }}
        >
          <polygon points="158,105 175,115 170,135 155,125" fill={bodyBlackRight} />
          <polygon points="175,115 185,130 180,145 170,135" fill={bodyBlackLeft} />
          <polygon points="158,105 155,125 155,135 158,115" fill={bodyBlackTop} />
        </motion.g>

        {/* Wise Graduation Cap (Rendered as 3D blocky platform) */}
        <g style={{ transform: "translate(0, -5px)" }}>
          {/* Cap Column Support */}
          <polygon points="85,38 115,38 110,48 90,48" fill="#1f2937" />
          {/* Top Diamond Flat Voxel */}
          <polygon points="100,15 150,26 100,37 50,26" fill="#111827" stroke="#374151" strokeWidth="2.5" />
          {/* Side face for 3D depth */}
          <polygon points="50,26 100,37 100,41 50,30" fill="#1f2937" />
          <polygon points="100,37 150,26 150,30 100,41" fill="#0f172a" />
          
          {/* Neon Gold tassel block */}
          <path d="M100,26 L135,31 L138,48" stroke="#f59e0b" strokeWidth="2.5" fill="none" strokeLinecap="square" />
          <rect x="135" y="48" width="6" height="6" fill="#f59e0b" />
        </g>

        {/* Small lightbulb in curious mood (retro block style) */}
        {mood === "curious" && (
          <g style={{ transform: "translate(150px, 15px)" }}>
            <rect x="0" y="0" width="16" height="16" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
            <polygon points="4,16 12,16 10,21 6,21" fill="#9ca3af" />
            <line x1="8" y1="-4" x2="8" y2="-1" stroke="#fbbf24" strokeWidth="2" />
            <line x1="-3" y1="8" x2="-1" y2="8" stroke="#fbbf24" strokeWidth="2" />
            <line x1="17" y1="8" x2="19" y2="8" stroke="#fbbf24" strokeWidth="2" />
          </g>
        )}
      </motion.svg>

      {/* Tiny speech indicator during curiosity */}
      {mood === "talk" && (
        <span className="absolute bottom-[-15px] bg-[#00ff66] text-[#000] text-[8px] font-pixel px-2 py-1 rounded border-2 border-[#000] shadow-md animate-bounce">
          Alvinegra falando...
        </span>
      )}
    </div>
  );
}
