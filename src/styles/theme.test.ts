import { beforeEach, describe, expect, it } from 'vitest'
import './index.css'

function renderTokenProbe(className: string) {
  const element = document.createElement('div')
  element.className = className
  document.body.append(element)
  return getComputedStyle(element)
}

describe('light theme semantic colors', () => {
  beforeEach(() => {
    document.documentElement.classList.remove('dark')
    document.body.replaceChildren()
  })

  it('renders the verified core dashboard colors through semantic utilities', () => {
    expect(renderTokenProbe('bg-primary').backgroundColor).toBe(
      'rgb(52, 66, 147)'
    )
    expect(renderTokenProbe('text-foreground').color).toBe(
      'rgba(0, 0, 0, 0.87)'
    )
    expect(renderTokenProbe('text-card-foreground').color).toBe(
      'rgba(0, 0, 0, 0.87)'
    )
    expect(renderTokenProbe('text-popover-foreground').color).toBe(
      'rgba(0, 0, 0, 0.87)'
    )
    expect(renderTokenProbe('text-muted-foreground').color).toBe(
      'rgb(87, 88, 89)'
    )
    expect(renderTokenProbe('bg-destructive').backgroundColor).toBe(
      'rgb(208, 22, 25)'
    )
    expect(renderTokenProbe('border border-border').borderTopColor).toBe(
      'rgb(235, 235, 235)'
    )
    expect(renderTokenProbe('border border-input').borderTopColor).toBe(
      'rgb(220, 223, 227)'
    )
  })

  it('renders positive, notification, and link roles independently of accent', () => {
    expect(renderTokenProbe('text-positive').color).toBe('rgb(36, 153, 62)')
    expect(renderTokenProbe('bg-notification').backgroundColor).toBe(
      'rgb(255, 205, 96)'
    )
    expect(renderTokenProbe('text-link').color).toBe('rgb(55, 75, 190)')
    expect(renderTokenProbe('text-link-hover').color).toBe('rgb(121, 131, 189)')
    expect(renderTokenProbe('text-link-visited').color).toBe(
      'rgb(188, 55, 190)'
    )
    expect(renderTokenProbe('bg-accent').backgroundColor).not.toBe(
      'rgb(255, 205, 96)'
    )
  })
})
