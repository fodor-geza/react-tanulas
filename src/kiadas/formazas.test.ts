import { describe, it, expect } from 'vitest'
import { formazottOsszeg } from './formazas'

describe('formazottOsszeg', () => {
	it('ezres tagolással formáz', () => {
		expect(formazottOsszeg(12000)).toBe('12\u00A0000\u00A0Ft')
	})
	it('kis számot tagolás nélkül formáz', () => {
		expect(formazottOsszeg(800)).toBe('800\u00A0Ft')
	})
})	