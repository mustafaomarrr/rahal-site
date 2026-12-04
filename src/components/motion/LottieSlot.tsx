import { DotLottieReact } from '@lottiefiles/dotlottie-react'
import { useReducedMotion } from 'motion/react'

/**
 * Plays a .lottie / .json animation from /public/lottie.
 * Rules: flat colours from the brand palette only, ≤ 150 KB, loops only if decorative.
 */
export function LottieSlot({ src, loop = false, className, label }: { src: string; loop?: boolean; className?: string; label: string }) {
  const reduce = useReducedMotion()
  return (
    <div className={className} role="img" aria-label={label}>
      <DotLottieReact src={src} loop={loop && !reduce} autoplay={!reduce} />
    </div>
  )
}
