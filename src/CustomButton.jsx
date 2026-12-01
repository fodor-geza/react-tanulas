function CustomButton({ text, onClick, szin = 'kek', meret = 'normal' }) {
	const szinMap = {
		kek: '#3498db',
		zold: '#27ae60',
		piros: '#e74c3c',
		sarga: '#f39c12'
	}

	const meretMap = {
		kicsi: { padding: '8px 16px', fontSize: '12px' },
		normal: { padding: '12px 24px', fontSize: '16px' },
		nagy: { padding: '16px 32px', fontSize: '18px' }
	}

	return (
		<button
			onClick={onClick}
			style={{
				backgroundColor: szinMap[szin] || szinMap.kek,
				color: 'white',
				border: 'none',
				borderRadius: '6px',
				cursor: 'pointer',
				fontWeight: 'bold',
				transition: 'all 0.3s ease',
				...meretMap[meret],
				boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
			}}
			onMouseEnter={(e) => {
				e.target.style.transform = 'translateY(-2px)'
				e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)'
			}}
			onMouseLeave={(e) => {
				e.target.style.transform = 'translateY(0)'
				e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)'
			}}
		>
			{text}
		</button>
	)
}

export default CustomButton
