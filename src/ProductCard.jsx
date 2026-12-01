function ProductCard({ nev, ar, keszlet, szin }) {
	const kulonbozo_szin = {
		piros: '#ff6b6b',
		kek: '#4ecdc4',
		zold: '#45b7d1',
		sarga: '#ffd93d',
		lila: '#a8e6cf'
	}

	const szinKod = kulonbozo_szin[szin] || '#e0e0e0'
	const vanKeszlet = keszlet > 0

	return (
		<div style={{
			border: `3px solid ${szinKod}`,
			borderRadius: '10px',
			padding: '20px',
			margin: '10px',
			maxWidth: '250px',
			backgroundColor: vanKeszlet ? '#fff' : '#f5f5f5',
			opacity: vanKeszlet ? 1 : 0.7,
			transition: 'all 0.3s ease'
		}}>
			<div style={{
				backgroundColor: szinKod,
				padding: '10px',
				borderRadius: '5px',
				marginBottom: '10px',
				color: 'white',
				fontWeight: 'bold',
				textAlign: 'center'
			}}>
				{szin.toUpperCase()}
			</div>

			<h3 style={{ margin: '10px 0', color: '#333' }}>{nev}</h3>
			
			<p style={{ fontSize: '24px', fontWeight: 'bold', color: szinKod, margin: '10px 0' }}>
				{ar} Ft
			</p>

			<p style={{ margin: '10px 0', color: vanKeszlet ? '#27ae60' : '#e74c3c' }}>
				{vanKeszlet ? `✅ ${keszlet} db készleten` : '❌ Nincs készlet'}
			</p>

			<button 
				disabled={!vanKeszlet}
				style={{
					width: '100%',
					padding: '10px',
					backgroundColor: vanKeszlet ? szinKod : '#ccc',
					color: 'white',
					border: 'none',
					borderRadius: '5px',
					cursor: vanKeszlet ? 'pointer' : 'not-allowed',
					fontWeight: 'bold',
					transition: 'all 0.3s'
				}}
				onMouseOver={(e) => vanKeszlet && (e.target.opacity = '0.8')}
			>
				{vanKeszlet ? 'Kosárba' : 'Nem elérhető'}
			</button>
		</div>
	)
}

export default ProductCard
