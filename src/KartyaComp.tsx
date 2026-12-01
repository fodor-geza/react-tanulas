interface KartyaCompProps{
	cim: string
	leiras: string
	kep?: string
}

function KartyaComp({ cim, leiras, kep }: KartyaCompProps) {
	return (
		<div style={{
			border: '1px solid #ddd',
			borderRadius: '8px',
			padding: '16px',
			margin: '10px',
			maxWidth: '300px',
			backgroundColor: '#f9f9f9'
		}}>
			{kep && <img src={kep} alt={cim} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }} />}
			<h3>{cim}</h3>
			<p>{leiras}</p>
		</div>
	)
}

export default KartyaComp
