import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Minden teszt után leveszi a kirajzolt komponenst, hogy a tesztek ne zavarják egymást
afterEach(() => {
	cleanup()
})
