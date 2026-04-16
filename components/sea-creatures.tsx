"use client"

import { useState, useEffect } from "react"

interface Creature {
  id: number
  type: "crab" | "octopus" | "shell" | "starfish" | "fish"
  x: number
  y: number
  size: number
  delay: number
  direction: number
}

// Animated Crab SVG Component
function AnimatedCrab({ 
  size, 
  isHovered,
  onClick 
}: { 
  size: number
  isHovered: boolean
  onClick: () => void
}) {
  return (
    <svg 
      viewBox="0 0 100 80" 
      width={size} 
      height={size * 0.8}
      onClick={onClick}
      className="cursor-pointer transition-transform"
      style={{
        animation: isHovered ? 'crab-dance 0.3s ease-in-out infinite' : 'crab-walk 2s ease-in-out infinite',
      }}
    >
      {/* Body */}
      <ellipse cx="50" cy="45" rx="25" ry="18" fill="#E85D4C" />
      <ellipse cx="50" cy="45" rx="22" ry="15" fill="#F47461" />
      
      {/* Eyes */}
      <circle cx="42" cy="32" r="6" fill="#E85D4C" />
      <circle cx="58" cy="32" r="6" fill="#E85D4C" />
      <circle cx="42" cy="30" r="4" fill="white" />
      <circle cx="58" cy="30" r="4" fill="white" />
      <circle cx="43" cy="29" r="2" fill="#333" />
      <circle cx="59" cy="29" r="2" fill="#333" />
      
      {/* Claws */}
      <ellipse cx="15" cy="45" rx="12" ry="8" fill="#E85D4C" 
        style={{ 
          transformOrigin: '25px 45px',
          animation: isHovered ? 'claw-snap 0.2s ease-in-out infinite' : 'none'
        }} 
      />
      <ellipse cx="85" cy="45" rx="12" ry="8" fill="#E85D4C"
        style={{ 
          transformOrigin: '75px 45px',
          animation: isHovered ? 'claw-snap 0.2s ease-in-out infinite 0.1s' : 'none'
        }} 
      />
      
      {/* Legs */}
      <line x1="30" y1="55" x2="20" y2="70" stroke="#E85D4C" strokeWidth="4" strokeLinecap="round" />
      <line x1="35" y1="58" x2="28" y2="72" stroke="#E85D4C" strokeWidth="4" strokeLinecap="round" />
      <line x1="40" y1="60" x2="35" y2="74" stroke="#E85D4C" strokeWidth="4" strokeLinecap="round" />
      <line x1="70" y1="55" x2="80" y2="70" stroke="#E85D4C" strokeWidth="4" strokeLinecap="round" />
      <line x1="65" y1="58" x2="72" y2="72" stroke="#E85D4C" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="60" x2="65" y2="74" stroke="#E85D4C" strokeWidth="4" strokeLinecap="round" />
      
      {/* Smile when hovered */}
      {isHovered && (
        <path d="M 42 50 Q 50 56 58 50" stroke="#333" strokeWidth="2" fill="none" />
      )}
    </svg>
  )
}

// Animated Octopus SVG Component
function AnimatedOctopus({ 
  size, 
  isHovered,
  onClick 
}: { 
  size: number
  isHovered: boolean
  onClick: () => void
}) {
  return (
    <svg 
      viewBox="0 0 100 120" 
      width={size} 
      height={size * 1.2}
      onClick={onClick}
      className="cursor-pointer"
      style={{
        animation: isHovered ? 'octopus-bounce 0.4s ease-in-out infinite' : 'octopus-float 3s ease-in-out infinite',
      }}
    >
      {/* Head */}
      <ellipse cx="50" cy="35" rx="30" ry="28" fill="#9B59B6" />
      <ellipse cx="50" cy="35" rx="27" ry="25" fill="#A66BBF" />
      
      {/* Eyes */}
      <ellipse cx="38" cy="32" rx="8" ry="10" fill="white" />
      <ellipse cx="62" cy="32" rx="8" ry="10" fill="white" />
      <circle cx="40" cy="33" r="4" fill="#333" />
      <circle cx="64" cy="33" r="4" fill="#333" />
      <circle cx="41" cy="32" r="1.5" fill="white" />
      <circle cx="65" cy="32" r="1.5" fill="white" />
      
      {/* Blush when hovered */}
      {isHovered && (
        <>
          <ellipse cx="28" cy="42" rx="5" ry="3" fill="#E8A0BF" opacity="0.6" />
          <ellipse cx="72" cy="42" rx="5" ry="3" fill="#E8A0BF" opacity="0.6" />
        </>
      )}
      
      {/* Mouth */}
      <ellipse cx="50" cy="48" rx="4" ry="3" fill="#7D3C98" />
      
      {/* Tentacles */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i * 22.5) - 80
        const startX = 50 + Math.cos(angle * Math.PI / 180) * 25
        const startY = 55 + Math.sin(angle * Math.PI / 180) * 10
        return (
          <path
            key={i}
            d={`M ${startX} ${startY} Q ${startX + (i < 4 ? -15 : 15)} ${startY + 30} ${startX + (i < 4 ? -10 : 10)} ${startY + 55}`}
            stroke="#9B59B6"
            strokeWidth="8"
            strokeLinecap="round"
            fill="none"
            style={{
              animation: isHovered 
                ? `tentacle-wave 0.3s ease-in-out infinite ${i * 0.05}s` 
                : `tentacle-idle 2s ease-in-out infinite ${i * 0.2}s`,
            }}
          />
        )
      })}
    </svg>
  )
}

// Animated Shell SVG Component
function AnimatedShell({ 
  size, 
  isHovered,
  onClick 
}: { 
  size: number
  isHovered: boolean
  onClick: () => void
}) {
  const [isOpen, setIsOpen] = useState(false)
  
  return (
    <svg 
      viewBox="0 0 80 60" 
      width={size} 
      height={size * 0.75}
      onClick={() => { onClick(); setIsOpen(!isOpen); }}
      className="cursor-pointer"
      style={{
        animation: isHovered ? 'shell-wiggle 0.3s ease-in-out infinite' : 'none',
      }}
    >
      {/* Bottom shell */}
      <path 
        d="M 10 55 Q 40 65 70 55 L 65 35 Q 40 30 15 35 Z" 
        fill="#F5DEB3"
        stroke="#D2B48C"
        strokeWidth="2"
      />
      
      {/* Top shell */}
      <g style={{
        transformOrigin: '40px 35px',
        transform: isOpen || isHovered ? 'rotate(-20deg)' : 'rotate(0deg)',
        transition: 'transform 0.3s ease-out',
      }}>
        <path 
          d="M 10 35 Q 40 -5 70 35 L 65 35 Q 40 5 15 35 Z" 
          fill="#FFE4C4"
          stroke="#D2B48C"
          strokeWidth="2"
        />
        {/* Shell ridges */}
        <path d="M 25 30 Q 40 10 55 30" stroke="#D2B48C" strokeWidth="1" fill="none" />
        <path d="M 30 25 Q 40 12 50 25" stroke="#D2B48C" strokeWidth="1" fill="none" />
        <path d="M 35 20 Q 40 14 45 20" stroke="#D2B48C" strokeWidth="1" fill="none" />
      </g>
      
      {/* Pearl inside (visible when open/hovered) */}
      {(isOpen || isHovered) && (
        <circle cx="40" cy="45" r="8" fill="url(#pearl-gradient)">
          <animate attributeName="opacity" values="0;1" dur="0.3s" fill="freeze" />
        </circle>
      )}
      
      <defs>
        <radialGradient id="pearl-gradient" cx="35%" cy="35%">
          <stop offset="0%" stopColor="#FFFAF0" />
          <stop offset="50%" stopColor="#F5F5DC" />
          <stop offset="100%" stopColor="#E8E8D0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

// Animated Starfish SVG Component
function AnimatedStarfish({ 
  size, 
  isHovered,
  onClick 
}: { 
  size: number
  isHovered: boolean
  onClick: () => void
}) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      width={size} 
      height={size}
      onClick={onClick}
      className="cursor-pointer"
      style={{
        animation: isHovered ? 'starfish-spin 1s ease-in-out infinite' : 'starfish-pulse 2s ease-in-out infinite',
      }}
    >
      {/* Starfish body */}
      <polygon 
        points="50,5 61,35 95,35 68,57 79,90 50,70 21,90 32,57 5,35 39,35" 
        fill="#FF7F50"
        stroke="#E86840"
        strokeWidth="2"
      />
      {/* Inner pattern */}
      <polygon 
        points="50,20 56,38 75,38 60,50 66,68 50,56 34,68 40,50 25,38 44,38" 
        fill="#FF9970"
      />
      {/* Center */}
      <circle cx="50" cy="45" r="8" fill="#FFB090" />
      
      {/* Dots pattern */}
      <circle cx="50" cy="25" r="2" fill="#E86840" />
      <circle cx="70" cy="42" r="2" fill="#E86840" />
      <circle cx="62" cy="65" r="2" fill="#E86840" />
      <circle cx="38" cy="65" r="2" fill="#E86840" />
      <circle cx="30" cy="42" r="2" fill="#E86840" />
    </svg>
  )
}

// Animated Fish SVG Component
function AnimatedFish({ 
  size, 
  isHovered,
  onClick,
  direction 
}: { 
  size: number
  isHovered: boolean
  onClick: () => void
  direction: number
}) {
  return (
    <svg 
      viewBox="0 0 80 50" 
      width={size} 
      height={size * 0.625}
      onClick={onClick}
      className="cursor-pointer"
      style={{
        transform: direction < 0 ? 'scaleX(-1)' : 'scaleX(1)',
        animation: isHovered ? 'fish-wiggle 0.2s ease-in-out infinite' : 'fish-swim 1.5s ease-in-out infinite',
      }}
    >
      {/* Body */}
      <ellipse cx="35" cy="25" rx="25" ry="15" fill="#4ECDC4" />
      <ellipse cx="35" cy="25" rx="22" ry="12" fill="#5EDDD4" />
      
      {/* Tail */}
      <polygon points="60,25 80,10 80,40" fill="#4ECDC4" />
      
      {/* Fin */}
      <path d="M 30 12 Q 35 0 40 12" fill="#3DBDB4" />
      
      {/* Eye */}
      <circle cx="22" cy="22" r="5" fill="white" />
      <circle cx="23" cy="21" r="2.5" fill="#333" />
      
      {/* Stripes */}
      <path d="M 35 12 L 35 38" stroke="#3DBDB4" strokeWidth="2" />
      <path d="M 45 15 L 45 35" stroke="#3DBDB4" strokeWidth="2" />
      
      {/* Bubbles when hovered */}
      {isHovered && (
        <>
          <circle cx="12" cy="18" r="2" fill="#87CEEB" opacity="0.7">
            <animate attributeName="cy" values="18;8" dur="0.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0" dur="0.5s" repeatCount="indefinite" />
          </circle>
          <circle cx="8" cy="22" r="1.5" fill="#87CEEB" opacity="0.6">
            <animate attributeName="cy" values="22;10" dur="0.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0" dur="0.6s" repeatCount="indefinite" />
          </circle>
        </>
      )}
    </svg>
  )
}

export function SeaCreatures({ 
  variant = "scattered",
  count = 5,
  types = ["crab", "octopus", "shell", "starfish", "fish"] as const
}: {
  variant?: "scattered" | "bottom" | "corner"
  count?: number
  types?: readonly ("crab" | "octopus" | "shell" | "starfish" | "fish")[]
}) {
  const [creatures, setCreatures] = useState<Creature[]>([])
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [clickedId, setClickedId] = useState<number | null>(null)

  useEffect(() => {
    const generated: Creature[] = []
    for (let i = 0; i < count; i++) {
      const type = types[i % types.length]
      let x, y
      
      if (variant === "bottom") {
        x = 10 + (i * (80 / count)) + Math.random() * 10
        y = 85 + Math.random() * 10
      } else if (variant === "corner") {
        x = Math.random() < 0.5 ? Math.random() * 15 : 85 + Math.random() * 10
        y = 70 + Math.random() * 25
      } else {
        x = 5 + Math.random() * 85
        y = 60 + Math.random() * 35
      }
      
      generated.push({
        id: i,
        type,
        x,
        y,
        size: 40 + Math.random() * 30,
        delay: Math.random() * 2,
        direction: Math.random() > 0.5 ? 1 : -1,
      })
    }
    setCreatures(generated)
  }, [count, types, variant])

  const handleClick = (id: number) => {
    setClickedId(id)
    setTimeout(() => setClickedId(null), 500)
  }

  const renderCreature = (creature: Creature) => {
    const isHovered = hoveredId === creature.id
    const isClicked = clickedId === creature.id
    const commonProps = {
      size: creature.size,
      isHovered: isHovered || isClicked,
      onClick: () => handleClick(creature.id),
    }

    switch (creature.type) {
      case "crab":
        return <AnimatedCrab {...commonProps} />
      case "octopus":
        return <AnimatedOctopus {...commonProps} />
      case "shell":
        return <AnimatedShell {...commonProps} />
      case "starfish":
        return <AnimatedStarfish {...commonProps} />
      case "fish":
        return <AnimatedFish {...commonProps} direction={creature.direction} />
      default:
        return null
    }
  }

  return (
    <>
      <style jsx global>{`
        @keyframes crab-walk {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-3px) rotate(-2deg); }
          75% { transform: translateX(3px) rotate(2deg); }
        }
        @keyframes crab-dance {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-5px) rotate(-5deg); }
          50% { transform: translateY(0) rotate(0deg); }
          75% { transform: translateY(-5px) rotate(5deg); }
        }
        @keyframes claw-snap {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(15deg); }
        }
        @keyframes octopus-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes octopus-bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-15px) scale(1.05); }
        }
        @keyframes tentacle-idle {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes tentacle-wave {
          0%, 100% { transform: rotate(-5deg); }
          50% { transform: rotate(5deg); }
        }
        @keyframes shell-wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-5deg); }
          75% { transform: rotate(5deg); }
        }
        @keyframes starfish-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes starfish-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes fish-swim {
          0%, 100% { transform: translateX(0) translateY(0); }
          25% { transform: translateX(5px) translateY(-2px); }
          50% { transform: translateX(10px) translateY(0); }
          75% { transform: translateX(5px) translateY(2px); }
        }
        @keyframes fish-wiggle {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
      `}</style>
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {creatures.map((creature) => (
          <div
            key={creature.id}
            className="absolute pointer-events-auto"
            style={{
              left: `${creature.x}%`,
              top: `${creature.y}%`,
              animationDelay: `${creature.delay}s`,
            }}
            onMouseEnter={() => setHoveredId(creature.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {renderCreature(creature)}
          </div>
        ))}
      </div>
    </>
  )
}
