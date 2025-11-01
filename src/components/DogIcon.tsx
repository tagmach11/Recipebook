import React from 'react'

interface DogIconProps {
  size?: number
  className?: string
}

export const DogIcon: React.FC<DogIconProps> = ({ size = 64, className = '' }) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
    >
      {/* 배경 */}
      <rect x="0" y="0" width="64" height="64" rx="16" ry="16" fill="#EADDCB" />
      
      {/* 머리 위 털 */}
      <path
        d="M 32 8 Q 32 12 34 14 Q 36 16 32 16 Q 28 16 30 14 Q 32 12 32 8"
        fill="#A06A47"
        stroke="#7A4F33"
        strokeWidth="1.5"
      />
      
      {/* 왼쪽 귀 */}
      <path
        d="M 20 22 Q 18 24 18 28 Q 18 32 22 34 Q 20 30 20 26 Q 20 24 20 22"
        fill="#A06A47"
        stroke="#7A4F33"
        strokeWidth="2"
      />
      <path
        d="M 20 22 Q 20 24 20 26 Q 20 30 22 34 Q 22 30 22 26 Q 22 24 22 22"
        fill="#FFF9E8"
        stroke="#7A4F33"
        strokeWidth="1"
      />
      
      {/* 오른쪽 귀 */}
      <path
        d="M 44 22 Q 46 24 46 28 Q 46 32 42 34 Q 44 30 44 26 Q 44 24 44 22"
        fill="#A06A47"
        stroke="#7A4F33"
        strokeWidth="2"
      />
      <path
        d="M 44 22 Q 44 24 44 26 Q 44 30 42 34 Q 42 30 42 26 Q 42 24 42 22"
        fill="#FFF9E8"
        stroke="#7A4F33"
        strokeWidth="1"
      />
      
      {/* 얼굴 */}
      <ellipse
        cx="32"
        cy="34"
        rx="18"
        ry="20"
        fill="#FFF9E8"
        stroke="#7A4F33"
        strokeWidth="2"
      />
      
      {/* 그림자 (얼굴 아래) */}
      <ellipse cx="32" cy="48" rx="14" ry="6" fill="#F0E8D0" opacity="0.6" />
      
      {/* 왼쪽 눈 */}
      <circle cx="26" cy="30" r="2.5" fill="#000000" />
      <circle cx="26.5" cy="29.5" r="0.8" fill="#FFFFFF" />
      
      {/* 오른쪽 눈 */}
      <circle cx="38" cy="30" r="2.5" fill="#000000" />
      <circle cx="38.5" cy="29.5" r="0.8" fill="#FFFFFF" />
      
      {/* 코 */}
      <ellipse cx="32" cy="36" rx="3" ry="2.5" fill="#A06A47" stroke="#7A4F33" strokeWidth="1" />
      
      {/* 코 아래 선 */}
      <path d="M 32 38.5 L 32 42" stroke="#7A4F33" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* 입 */}
      <path
        d="M 28 42 Q 30 44 32 44 Q 34 44 36 42"
        stroke="#7A4F33"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      
      {/* 귀 그림자 */}
      <path
        d="M 22 34 Q 20 32 20 28"
        fill="none"
        stroke="#F0E8D0"
        strokeWidth="1.5"
        opacity="0.6"
      />
      <path
        d="M 42 34 Q 44 32 44 28"
        fill="none"
        stroke="#F0E8D0"
        strokeWidth="1.5"
        opacity="0.6"
      />
    </svg>
  )
}

