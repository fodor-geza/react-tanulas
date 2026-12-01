import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App'

const gyoker = document.getElementById('root')
const queryClient = new QueryClient()

if (gyoker === null){
	throw new Error('Nem található a #root elem az index.html-ben')
}

createRoot(gyoker).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<App />
		</QueryClientProvider>
	</StrictMode>,
)