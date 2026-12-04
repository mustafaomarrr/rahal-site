import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'
import { press, spring } from '../../lib/motion'

type Variant = 'primary' | 'secondary' | 'onDark' | 'ghost'

const styles: Record<Variant, string> = {
  primary: 'bg-volt text-forest active:bg-volt-600',
  secondary: 'bg-paper text-forest ring-2 ring-inset ring-forest active:bg-mint',
  onDark: 'bg-volt text-forest active:bg-volt-600',
  ghost: 'bg-transparent text-forest underline underline-offset-4',
}

type Common = { variant?: Variant; full?: boolean; className?: string; children: ReactNode }
type AsButton = Common & Omit<HTMLMotionProps<'button'>, keyof Common> & { href?: undefined }
type AsLink = Common & Omit<HTMLMotionProps<'a'>, keyof Common> & { href: string }

/**
 * Primary interactive element. Min 48px tall; press = quick spring scale.
 * Pass `href` to render a real link (the SuperQi handoff must be a link, so long-press
 * and "open in new tab" keep working).
 */
export function Button(props: AsButton | AsLink) {
  const { variant = 'primary', full, className = '', children, ...rest } = props
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-pill px-6 text-body font-medium transition-colors duration-200 ${styles[variant]} ${full ? 'w-full' : ''} ${className}`
  if ('href' in rest && rest.href !== undefined) {
    return (
      <motion.a whileTap={{ scale: press.button }} transition={spring.press} className={cls} {...(rest as HTMLMotionProps<'a'>)}>
        {children}
      </motion.a>
    )
  }
  return (
    <motion.button
      type="button"
      whileTap={{ scale: press.button }}
      transition={spring.press}
      className={cls}
      {...(rest as HTMLMotionProps<'button'>)}
    >
      {children}
    </motion.button>
  )
}
