import { describe, expect, it } from 'vitest'

const sum = (a: number, b: number) => a + b

describe('Sync unit test', () => {
  it('adds two numbers correctly', () => {
    expect(sum(2, 3)).toBe(5)
  })
})
