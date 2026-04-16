"use client"

import { useState } from "react"

export function InteractiveOctopus() {
  const [isHovered, setIsHovered] = useState(false)
  const [isSwimming, setIsSwimming] = useState(false)
  const [swimPosition, setSwimPosition] = useState({ x: 0, y: 0 })
  const [bubbles, setBubbles] = useState<{ id: number; x: number; delay: number; size: number }[]>([])

  const handleClick = () => {
    if (isSwimming) return
    
    setIsSwimming(true)
    
    // Create initial bubbles on click
    const newBubbles = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 40 - 20,
      delay: Math.random() * 0.3,
      size: Math.random() * 8 + 4,
    }))
    setBubbles(newBubbles)
    
    // Swim around - random movements
    const swimDuration = 3000
    const interval = setInterval(() => {
      setSwimPosition({
        x: Math.random() * 100 - 50,
        y: Math.random() * 80 - 40,
      })
      
      // Add more bubbles while swimming
      setBubbles(prev => [
        ...prev.slice(-10), // Keep only last 10 bubbles
        {
          id: Date.now(),
          x: Math.random() * 50 - 25,
          delay: 0,
          size: Math.random() * 6 + 3,
        }
      ])
    }, 400)
    
    setTimeout(() => {
      clearInterval(interval)
      setSwimPosition({ x: 0, y: 0 })
      setIsSwimming(false)
      setBubbles([])
    }, swimDuration)
  }

  return (
    <>
      <style jsx global>{`
        @keyframes octopus-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-8px) rotate(-1deg); }
          50% { transform: translateY(-4px) rotate(0deg); }
          75% { transform: translateY(-10px) rotate(1deg); }
        }
        @keyframes octopus-dance {
          0%, 100% { transform: translateY(0) scale(1) rotate(0deg); }
          25% { transform: translateY(-15px) scale(1.05) rotate(-4deg); }
          50% { transform: translateY(-8px) scale(1.03) rotate(0deg); }
          75% { transform: translateY(-18px) scale(1.06) rotate(4deg); }
        }
        @keyframes tentacle-flow {
          0%, 100% { transform: rotate(0deg) translateX(0); }
          33% { transform: rotate(5deg) translateX(2px); }
          66% { transform: rotate(-5deg) translateX(-2px); }
        }
        @keyframes tentacle-dance {
          0%, 100% { transform: rotate(-12deg) translateX(-4px); }
          50% { transform: rotate(12deg) translateX(4px); }
        }
        @keyframes bubble-rise {
          0% {
            opacity: 0.8;
            transform: translateY(0) translateX(var(--bubble-x)) scale(1);
          }
          100% {
            opacity: 0;
            transform: translateY(-100px) translateX(calc(var(--bubble-x) + 20px)) scale(0.4);
          }
        }
        @keyframes eye-blink {
          0%, 45%, 55%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(0.1); }
        }
      `}</style>
      
      <div 
        className="relative cursor-pointer select-none transition-all duration-300 ease-out"
        style={{
          transform: `translate(${swimPosition.x}px, ${swimPosition.y}px)`,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        role="button"
        aria-label="Interactive octopus - click to make it swim!"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      >
        {/* Bubbles that follow the octopus */}
        {bubbles.map((bubble) => (
          <div
            key={bubble.id}
            className="absolute left-1/2 top-0 rounded-full bg-sky/40 border border-sky/60"
            style={{
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
              '--bubble-x': `${bubble.x}px`,
              animation: `bubble-rise 1s ease-out forwards`,
              animationDelay: `${bubble.delay}s`,
            } as React.CSSProperties}
          />
        ))}
        
        <svg 
          viewBox="0 0 200 240" 
          className="w-32 h-36 sm:w-36 sm:h-44 md:w-44 md:h-52 lg:w-48 lg:h-56 transition-all duration-300"
          style={{
            animation: isHovered && !isSwimming
              ? 'octopus-dance 0.5s ease-in-out infinite' 
              : isSwimming 
                ? 'octopus-dance 0.3s ease-in-out infinite'
                : 'octopus-float 4s ease-in-out infinite',
            filter: isHovered || isSwimming 
              ? 'drop-shadow(0 0 12px rgba(155, 89, 182, 0.4))' 
              : 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))',
          }}
        >
          {/* Head */}
          <ellipse cx="100" cy="65" rx="60" ry="55" fill="#9B59B6" />
          <ellipse cx="100" cy="65" rx="55" ry="50" fill="#A66BBF" />
          
          {/* Head highlights */}
          <ellipse cx="75" cy="45" rx="15" ry="10" fill="#B87DC9" opacity="0.5" />
          
          {/* Eyes */}
          <g style={{ animation: !isHovered && !isSwimming ? 'eye-blink 4s ease-in-out infinite' : 'none', transformOrigin: '76px 60px' }}>
            <ellipse cx="76" cy="60" rx="16" ry="20" fill="white" />
            <ellipse 
              cx={isHovered || isSwimming ? 80 : 78} 
              cy={isHovered || isSwimming ? 58 : 62} 
              rx="8" 
              ry="10" 
              fill="#333"
              className="transition-all duration-200"
            />
            <circle cx={isHovered || isSwimming ? 82 : 80} cy={isHovered || isSwimming ? 56 : 60} r="3" fill="white" />
          </g>
          
          <g style={{ animation: !isHovered && !isSwimming ? 'eye-blink 4s ease-in-out infinite 0.1s' : 'none', transformOrigin: '124px 60px' }}>
            <ellipse cx="124" cy="60" rx="16" ry="20" fill="white" />
            <ellipse 
              cx={isHovered || isSwimming ? 128 : 126} 
              cy={isHovered || isSwimming ? 58 : 62} 
              rx="8" 
              ry="10" 
              fill="#333"
              className="transition-all duration-200"
            />
            <circle cx={isHovered || isSwimming ? 130 : 128} cy={isHovered || isSwimming ? 56 : 60} r="3" fill="white" />
          </g>
          
          {/* Eyebrows when excited */}
          {(isHovered || isSwimming) && (
            <>
              <path d="M 60 40 Q 76 32 90 38" stroke="#7D3C98" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M 110 38 Q 124 32 140 40" stroke="#7D3C98" strokeWidth="3" fill="none" strokeLinecap="round" />
            </>
          )}
          
          {/* Blush when active */}
          {(isHovered || isSwimming) && (
            <>
              <ellipse cx="55" cy="80" rx="10" ry="6" fill="#E8A0BF" opacity="0.7" />
              <ellipse cx="145" cy="80" rx="10" ry="6" fill="#E8A0BF" opacity="0.7" />
            </>
          )}
          
          {/* Mouth */}
          {(isHovered || isSwimming) ? (
            <path d="M 85 95 Q 100 115 115 95" stroke="#7D3C98" strokeWidth="4" fill="none" strokeLinecap="round" />
          ) : (
            <ellipse cx="100" cy="95" rx="8" ry="5" fill="#7D3C98" />
          )}
          
          {/* Tentacles */}
          {[
            { startX: 45, angle: -60, ctrl1: -35, ctrl2: -25 },
            { startX: 60, angle: -40, ctrl1: -25, ctrl2: -15 },
            { startX: 78, angle: -20, ctrl1: -15, ctrl2: -8 },
            { startX: 95, angle: 0, ctrl1: -5, ctrl2: 5 },
            { startX: 105, angle: 0, ctrl1: 5, ctrl2: -5 },
            { startX: 122, angle: 20, ctrl1: 15, ctrl2: 8 },
            { startX: 140, angle: 40, ctrl1: 25, ctrl2: 15 },
            { startX: 155, angle: 60, ctrl1: 35, ctrl2: 25 },
          ].map((tentacle, i) => (
            <path
              key={i}
              d={`M ${tentacle.startX} 110 
                  Q ${tentacle.startX + tentacle.ctrl1} 150 
                    ${tentacle.startX + tentacle.ctrl1 * 0.8} 180
                  Q ${tentacle.startX + tentacle.ctrl2} 210
                    ${tentacle.startX + tentacle.ctrl2 * 1.2} 230`}
              stroke="#9B59B6"
              strokeWidth="14"
              strokeLinecap="round"
              fill="none"
              style={{
                transformOrigin: `${tentacle.startX}px 110px`,
                animation: (isHovered || isSwimming)
                  ? `tentacle-dance 0.35s ease-in-out infinite ${i * 0.04}s` 
                  : `tentacle-flow 3s ease-in-out infinite ${i * 0.3}s`,
              }}
            />
          ))}
          
          {/* Tentacle suckers (simplified) */}
          {[45, 60, 78, 122, 140, 155].map((x, i) => (
            <g key={i}>
              <circle cx={x + (i < 3 ? -10 : 10)} cy="145" r="4" fill="#7D3C98" opacity="0.5" />
              <circle cx={x + (i < 3 ? -15 : 15)} cy="175" r="3" fill="#7D3C98" opacity="0.5" />
              <circle cx={x + (i < 3 ? -12 : 12)} cy="200" r="2.5" fill="#7D3C98" opacity="0.5" />
            </g>
          ))}
        </svg>
        
        {/* Tooltip */}
        <div 
          className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-ocean font-medium whitespace-nowrap transition-opacity duration-300 ${(isHovered || isSwimming) ? 'opacity-100' : 'opacity-0'}`}
        >
          {isSwimming ? "Wheee!" : "Click me!"}
        </div>
      </div>
    </>
  )
}
