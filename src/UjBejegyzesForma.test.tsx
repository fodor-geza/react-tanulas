import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import UjBejegyzesForma from './UjBejegyzesForma'
import userEvent from '@testing-library/user-event'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const pelda = { userId: 1, id: 1, title: 'Példa cím', body: 'Példa törzs' }

function kirajzol() {
	const queryClient = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	})
	render(
		<QueryClientProvider client={queryClient}>
			<MemoryRouter initialEntries={['/uj']}>
				<Routes>
					<Route path="/uj" element={<UjBejegyzesForma />} />
					<Route path="/bejegyzesek" element={<p>Lista oldal</p>} />
				</Routes>
			</MemoryRouter>
		</QueryClientProvider>
	)
	return queryClient
}

afterEach(() => {
	vi.unstubAllGlobals()
})

describe('UjBejegyzesForma', () => {
	it('érvényes adatokkal létrehozza a bejegyzést, a lista végére teszi, és visszanavigál', async () => {
		const letrehozott = { ...pelda, id: 101, title: 'Új cím', body: 'Új példa törzs' }
		const fetchMock = vi.fn()
			.mockResolvedValueOnce({ json: async () => letrehozott })
		vi.stubGlobal('fetch', fetchMock)
		const queryClient = kirajzol()
		queryClient.setQueryData(['postok'], [pelda])

		await userEvent.type(screen.getByLabelText('Cím'), 'Új cím')
		await userEvent.type(screen.getByLabelText('Szöveg'), 'Új példa törzs')
		await userEvent.click(await screen.findByRole('button', { name: 'Küldés' }))
		
		expect(await screen.findByText('Lista oldal')).toBeTruthy()
		expect(queryClient.getQueryData(['postok'])).toEqual([pelda, letrehozott])
		expect(fetchMock).toHaveBeenLastCalledWith(
			'https://jsonplaceholder.typicode.com/posts',
			expect.objectContaining({ method: 'POST', body: JSON.stringify({ title: 'Új cím', body: 'Új példa törzs' }) })
		)
	})
	it('érvénytelen adatokkal nem küld semmit', async () => {
		const fetchMock = vi.fn()
		vi.stubGlobal('fetch', fetchMock)
		kirajzol()
		
		await userEvent.click(await screen.findByRole('button', { name: 'Küldés' }))

		expect(fetchMock).not.toHaveBeenCalled()
		expect(screen.getByText('A cím legalább 3 karakter legyen')).toBeTruthy()
		expect(screen.getByText('A szöveg legalább 10 karakter legyen')).toBeTruthy()
	})
})
