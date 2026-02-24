import { describe, expect, it } from 'vitest'

const fetchNumber = async () => {
  return new Promise<number>((resolve) => {
    setTimeout(() => resolve(42), 10)
  })
}

describe('Async unit test', () => {
  it('resolves expected value', async () => {
    await expect(fetchNumber()).resolves.toBe(42)
  })
})
