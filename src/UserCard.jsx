function UserCard({ nev, email, szakterulet, foto, aktiv }) {
	return (
		<div style={{
			border: '2px solid #ecf0f1',
			borderRadius: '12px',
			padding: '20px',
			margin: '10px',
			maxWidth: '280px',
			backgroundColor: aktiv ? 'white' : '#f8f9fa',
			textAlign: 'center',
			boxShadow: aktiv ? '0 6px 12px rgba(0,0,0,0.15)' : '0 2px 4px rgba(0,0,0,0.1)',
			position: 'relative',
			transition: 'all 0.3s'
		}}>
			{/* Status badge */}
			<div style={{
				position: 'absolute',
				top: '10px',
				right: '10px',
				padding: '6px 12px',
				borderRadius: '20px',
				backgroundColor: aktiv ? '#27ae60' : '#95a5a6',
				color: 'white',
				fontSize: '12px',
				fontWeight: 'bold'
			}}>
				{aktiv ? '🟢 Aktív' : '⚪ Inaktív'}
			</div>

			{/* Profilkép */}
			{foto && (
				<img
					src={foto}
					alt={nev}
					style={{
						width: '100px',
						height: '100px',
						borderRadius: '50%',
						marginBottom: '15px',
						border: '3px solid #3498db',
						objectFit: 'cover'
					}}
				/>
			)}

			<h2 style={{ margin: '10px 0', color: '#2c3e50' }}>{nev}</h2>
			<p style={{ margin: '5px 0', color: '#7f8c8d', fontSize: '14px' }}>
				📧 {email}
			</p>
			<p style={{ margin: '10px 0', backgroundColor: '#ecf0f1', padding: '8px', borderRadius: '6px', fontWeight: 'bold', color: '#2980b9' }}>
				{szakterulet}
			</p>
		</div>
	)
}

export default UserCard
