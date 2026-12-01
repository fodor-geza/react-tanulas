function Rating({ szam = 0, maxNum = 5 }) {
	const csillagok = []

	for (let i = 1; i <= maxNum; i++) {
		csillagok.push(
			<span
				key={i}
				style={{
					fontSize: '32px',
					color: i <= szam ? '#ffd700' : '#ddd',
					marginRight: '5px',
					cursor: 'pointer',
					transition: 'all 0.2s'
				}}
				onMouseEnter={(e) => (e.target.style.fontSize = '40px')}
				onMouseLeave={(e) => (e.target.style.fontSize = '32px')}
			>
				★
			</span>
		)
	}

	return (
		<div style={{
			border: '2px solid #f39c12',
			borderRadius: '8px',
			padding: '20px',
			margin: '10px',
			maxWidth: '300px',
			backgroundColor: '#fffbf0',
			textAlign: 'center'
		}}>
			<h3>Értékelés</h3>
			<div>{csillagok}</div>
			<p style={{ marginTop: '10px', fontSize: '18px', fontWeight: 'bold', color: '#f39c12' }}>
				{szam} / {maxNum}
			</p>
		</div>
	)
}

export default Rating
