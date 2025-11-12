/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'lawn-light': '#16a34a',
        'lawn-dark': '#15803d',
      },
      animation: {
        'pop-in': 'popIn 0.3s ease-out',
        'idle-bob': 'idleBob 3s infinite ease-in-out',
        'shoot-recoil': 'shootRecoil 0.2s',
        'walk-lurch': 'walkLurch 1s infinite',
        'chomp': 'chomp 0.5s infinite',
        'flash-red': 'flashRed 0.1s',
        'attacker-die': 'attackerDie 0.5s forwards',
        'hit-splat': 'hitSplat 0.15s',
        'resource-fall': 'resourceFall 0.8s ease-out',
        'shake': 'shake 0.5s',
        'pulse-scale': 'pulseScale 0.15s',
        'fly-to-hud': 'flyToHud 0.6s ease-in-out forwards',
        'fadeIn': 'fadeIn 0.2s ease-out',
        'scaleUp': 'scaleUp 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleUp: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        popIn: {
          '0%': { transform: 'scale(0)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        idleBob: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        shootRecoil: {
          '0%': { transform: 'scale(1) translateX(0)' },
          '50%': { transform: 'scale(0.9) translateX(-5px)' },
          '100%': { transform: 'scale(1) translateX(0)' },
        },
        walkLurch: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        chomp: {
          '0%, 100%': { transform: 'scaleX(1) translateX(0)' },
          '50%': { transform: 'scaleX(1.1) translateX(2px)' },
        },
        flashRed: {
          '0%, 100%': { filter: 'brightness(100%) contrast(100%)' },
          '50%': { filter: 'brightness(300%) contrast(200%)' },
        },
        attackerDie: {
          '0%': { transform: 'rotate(0deg) translateY(0px)', opacity: '1' },
          '100%': { transform: 'rotate(80deg) translateY(20px)', opacity: '0' },
        },
        hitSplat: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
        resourceFall: {
          '0%': { transform: 'translateY(-100px)', opacity: '0' },
          '80%': { transform: 'translateY(0px)', opacity: '1' },
          '90%': { transform: 'translateY(-5px)' },
          '100%': { transform: 'translateY(0px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-10px)' },
          '75%': { transform: 'translateX(10px)' },
        },
        pulseScale: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3)' },
        },
        flyToHud: {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(var(--tx), var(--ty)) scale(0)', opacity: '0.5' },
        },
      },
    },
  },
  plugins: [],
}
