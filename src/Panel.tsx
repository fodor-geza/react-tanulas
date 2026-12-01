import type { ReactNode } from 'react'

interface PanelProps{
	cim: string
  	children: ReactNode
}

function Panel({ cim, children }: PanelProps) {
	return (
		<div style={{
			border: '1px solid #ccc',
			borderRadius: '8px',
			padding: '16px',
			margin: '12px 0'
		}}>
			<h3>{cim}</h3>
			{children}
		</div>
	)
}

export default Panel