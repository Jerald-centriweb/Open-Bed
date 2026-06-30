import { motion } from 'framer-motion'
import { useRef } from 'react'
import {
  VIEWBOX,
  O_LETTER,
  B_LETTER,
  TEXT_RING_GROUP_TRANSFORM,
  TEXT_RING_LETTERS,
} from './logoPathData'

const RotatingLogo = ({ size = 'medium', className = '', style = {} }) => {
  const logoRef = useRef(null)

  const sizes = {
    small: 'w-[80px]',
    default: 'w-[120px]',
    medium: 'w-[220px]',
    large: 'w-[400px]',
    xlarge: 'w-[500px]',
  }

  return (
    <div
      ref={logoRef}
      className={`relative overflow-hidden rounded-full aspect-square ${sizes[size]} ${className} mx-auto transform-gpu`}
      style={{
        filter: 'drop-shadow(0 12px 30px rgba(0,0,0,0.15))',
        ...style,
      }}
    >
      {/* Static layer: terracotta circle + O and B letter paths */}
      <svg
        viewBox={VIEWBOX}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        {/* Terracotta background — fills entire viewBox, container clips to circle */}
        <rect x="315" y="46" width="600" height="600" fill="#c66b4d" />

        {/* O letter - cream */}
        <g transform={O_LETTER.transform}>
          <g transform={O_LETTER.innerTransform}>
            <path d={O_LETTER.d} fill={O_LETTER.fill} fillOpacity="1" />
          </g>
        </g>

        {/* B letter - beige/taupe */}
        <g transform={B_LETTER.transform}>
          <g transform={B_LETTER.innerTransform}>
            <path d={B_LETTER.d} fill={B_LETTER.fill} fillOpacity="1" />
          </g>
        </g>
      </svg>

      {/* Rotating layer: text ring only */}
      <motion.svg
        viewBox={VIEWBOX}
        className="absolute inset-0 w-full h-full"
        animate={{ rotate: 360 }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        style={{ transformOrigin: 'center center' }}
        aria-hidden="true"
      >
        <g transform={TEXT_RING_GROUP_TRANSFORM}>
          {TEXT_RING_LETTERS.map((letter, i) => (
            <g key={i} fill="#ffffff" fillOpacity="1">
              <g transform={letter.transform}>
                <path d={letter.d} />
              </g>
            </g>
          ))}
        </g>
      </motion.svg>
    </div>
  )
}

export default RotatingLogo
