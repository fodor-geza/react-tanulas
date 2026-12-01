import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import UjKiadasForma from './UjKiadasForma'

describe('UjKiadasForma', () => {
	it('az UjKiadasForma meghívja az onHozzaadas -t', async () => {
		const onHozzaadas = vi.fn()
		render(<UjKiadasForma onHozzaadas={onHozzaadas} />)

		await userEvent.type(screen.getByLabelText('Megnevezés'), 'Kenyér')
		await userEvent.type(screen.getByLabelText('Összeg'), '800')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))

		expect(onHozzaadas).toHaveBeenCalledTimes(1)
		expect(onHozzaadas).toHaveBeenLastCalledWith(
			expect.objectContaining({ megnevezes: 'Kenyér', osszeg: 800, kategoria: 'Élelmiszer' })
		)
	})
	it('üres űrlapnál nem hívja meg az onHozzaadas-t, és hibát mutat', async () => {
		const onHozzaadas = vi.fn()
		render(<UjKiadasForma onHozzaadas={onHozzaadas} />)
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))

		expect(onHozzaadas).not.toHaveBeenCalled()
		expect(screen.getByText('A megnevezés nem lehet üres')).toBeTruthy()
		expect(screen.getByText('Az összeg pozitív egész legyen')).toBeTruthy()
	})
	it('sikeres hozzáadás után kiüríti a mezőket', async () => {
		const onHozzaadas = vi.fn()
		render(<UjKiadasForma onHozzaadas={onHozzaadas} />)

		await userEvent.type(screen.getByLabelText('Megnevezés'), 'Kenyér')
		await userEvent.type(screen.getByLabelText('Összeg'), '800')
		await userEvent.click(screen.getByRole('button', { name: 'Hozzáadás' }))

		expect(onHozzaadas).toHaveBeenCalledTimes(1)
		expect(screen.queryByDisplayValue('Kenyér')).toBeNull()
		expect(screen.queryByDisplayValue('800')).toBeNull()
	})
})
