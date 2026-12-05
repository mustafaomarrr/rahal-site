import * as React from "react"
import { ChevronRight, Search, X, type LucideIcon } from "lucide-react"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { site } from "@/content/site"
import { superQiLink } from "@/lib/engine"
import { DESKTOP, useMediaQuery } from "@/lib/use-media"
import { Bidi } from "./bidi"
import { useHandoff } from "./handoff"

/*
 * Help board parts (also used by the guide index). Built only from system components; no copy here.
 */

/**
 * One search field (Klarna Customer service: "Search anything"). System InputGroup: a search mark,
 * the field, and a 48px clear button while there is text. Esc clears too.
 */
export function SearchField({
  value,
  onChange,
  label,
  clearLabel,
  className,
}: {
  value: string
  onChange: (value: string) => void
  label: string
  clearLabel: string
  className?: string
}) {
  const field = React.useRef<HTMLInputElement>(null)
  return (
    <InputGroup className={className}>
      <InputGroupAddon>
        <Search className="size-5" aria-hidden />
      </InputGroupAddon>
      <InputGroupInput
        ref={field}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && value) {
            e.preventDefault()
            onChange("")
          }
          if (e.key === "Enter") e.currentTarget.blur()
        }}
        placeholder={label}
        aria-label={label}
        autoComplete="off"
        enterKeyHint="search"
        className="[&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <InputGroupAddon align="inline-end" className="py-0">
          <InputGroupButton
            size="icon-sm"
            className="size-12"
            aria-label={clearLabel}
            onClick={() => {
              onChange("")
              field.current?.focus()
            }}
          >
            <X className="size-5" />
          </InputGroupButton>
        </InputGroupAddon>
      )}
    </InputGroup>
  )
}

/**
 * Topic tiles. Structure: Klarna Customer service's grid (an icon in a quiet square, the label under it).
 * Card style 2 (the plain card); each whole tile jumps to its group further down the page.
 */
export function TopicGrid({
  label,
  items,
}: {
  label: string
  items: { id: string; title: string; href: string; icon: LucideIcon }[]
}) {
  return (
    <nav aria-label={label}>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
        {items.map(({ id, title, href, icon: Icon }) => (
          <li key={id}>
            <a
              href={href}
              className="group block h-full rounded-2xl outline-none transition-transform duration-120 ease-out focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-[0.98]"
            >
              <Card
                size="sm"
                className="h-full transition-colors group-hover:bg-muted/60"
              >
                <CardHeader className="h-full content-center gap-3 max-sm:flex max-sm:items-center sm:content-between sm:gap-6">
                  <span
                    className="flex size-12 items-center justify-center rounded-xl bg-muted"
                    aria-hidden
                  >
                    <Icon className="size-6" />
                  </span>
                  <CardTitle className="text-base font-semibold">
                    <Bidi text={title} />
                  </CardTitle>
                </CardHeader>
              </Card>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/**
 * Contact channels. Source: shadcnblocks contact7 (a grid of channels: icon, label, line), as system Items.
 * A row without an href is the in-app support: it opens the hand-off (not a main button).
 */
export function ContactList({
  page,
  items,
}: {
  page: string
  items: {
    id: string
    title: string
    text: string
    href?: string
    icon: LucideIcon
  }[]
}) {
  const { open } = useHandoff()
  const desktop = useMediaQuery(DESKTOP)
  return (
    <ul className="grid gap-3 lg:grid-cols-3">
      {items.map(({ id, title, text, href, icon: Icon }) => (
        <li key={id} className="flex">
          <Item variant="outline" className="bg-background transition-transform duration-120 ease-out active:scale-[0.98]" asChild>
            <a
              href={
                href ??
                superQiLink({ page, placement: "help_contact", locale: "ar" })
              }
              onClick={
                href || !desktop
                  ? undefined // phones: the link opens Rahal in SuperQi directly
                  : (e) => {
                      e.preventDefault()
                      // Support lives inside Rahal: the steps stop at "you enter Rahal", they don't promise a booking.
                      open({ page, placement: "help_contact", steps: site.handoff.stepsDesk.slice(0, 2) })
                    }
              }
            >
              <ItemMedia className="size-10">
                <Icon className="size-6" aria-hidden />
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="text-base font-semibold">
                  <Bidi text={title} />
                </ItemTitle>
                <ItemDescription className="text-sm">
                  <Bidi text={text} />
                </ItemDescription>
              </ItemContent>
              <ChevronRight className="size-5 shrink-0 text-muted-foreground rtl:-scale-x-100" aria-hidden />
            </a>
          </Item>
        </li>
      ))}
    </ul>
  )
}
