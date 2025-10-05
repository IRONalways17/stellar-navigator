import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./ui/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        space: {
          navy: "#0a0e27"
        },
        accent: {
          electric: "#00d4ff",
          purple: "#b537f2",
          nebula: "#ff006e"
        },
        text: {
          soft: "#f0f4f8"
        },
        highlight: {
          star: "#ffd700"
        }
      },
      fontFamily: {
        orbitron: ["var(--font-orbitron)"],
        spaceGrotesk: ["var(--font-space-grotesk)"]
      },
      backgroundImage: {
        aurora: "linear-gradient(120deg, rgba(0,212,255,0.35) 0%, rgba(181,55,242,0.3) 45%, rgba(255,0,110,0.3) 100%)"
      },
      boxShadow: {
        holo: "0 0 25px rgba(0,212,255,0.4), inset 0 0 30px rgba(181,55,242,0.2)",
        neon: "0 0 15px rgba(0,212,255,0.65)"
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite",
        dash: "dash 8s linear infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        scrollAurora: "scrollAurora 15s linear infinite",
        rotateSlow: "rotateSlow 30s linear infinite",
        meteor: "meteor 10s linear infinite",
        bob: "bob 5s ease-in-out infinite",
        gradientFlux: "gradientFlux 8s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(-4px)" },
          "50%": { transform: "translateY(4px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.75", filter: "brightness(1.2)" },
          "50%": { opacity: "1", filter: "brightness(1.5)" }
        },
        dash: {
          to: { strokeDashoffset: "1000" }
        },
        twinkle: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "1" }
        },
        scrollAurora: {
          to: { backgroundPosition: "200% 0" }
        },
        rotateSlow: {
          to: { transform: "rotate(360deg)" }
        },
        meteor: {
          "0%": {
            transform: "translate3d(0,0,0) rotate(45deg)",
            opacity: "0"
          },
          "10%": {
            opacity: "1"
          },
          "100%": {
            transform: "translate3d(150px, 150px, 0) rotate(45deg)",
            opacity: "0"
          }
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        },
        gradientFlux: {
          "0%": {
            backgroundPosition: "0% 50%"
          },
          "50%": {
            backgroundPosition: "100% 50%"
          },
          "100%": {
            backgroundPosition: "0% 50%"
          }
        }
      }
    }
  },
  plugins: []
};

export default config;
