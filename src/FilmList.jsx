function FilmCard({ cim, ev, director, rating, plakat }) {
	return (
		<div style={{
			border: '1px solid #ddd',
			borderRadius: '8px',
			overflow: 'hidden',
			margin: '10px',
			maxWidth: '200px',
			backgroundColor: 'white',
			boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
			transition: 'transform 0.3s'
		}}>
			{plakat && <img src={plakat} alt={cim} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />}
			<div style={{ padding: '12px' }}>
				<h3 style={{ margin: '5px 0', fontSize: '16px' }}>{cim}</h3>
				<p style={{ margin: '3px 0', color: '#666', fontSize: '12px' }}>
					📅 {ev} • {director}
				</p>
				<p style={{ margin: '5px 0', color: '#ff9800', fontWeight: 'bold' }}>
					⭐ {rating}/10
				</p>
			</div>
		</div>
	)
}

function FilmList({ filmek }) {
	return (
		<div>
			<h2>🎬 Film Katalógus</h2>
			<div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
				{filmek.map((film, idx) => (
					<FilmCard
						key={idx}
						cim={film.cim}
						ev={film.ev}
						director={film.director}
						rating={film.rating}
						plakat={film.plakat}
					/>
				))}
			</div>
		</div>
	)
}

export default FilmList
