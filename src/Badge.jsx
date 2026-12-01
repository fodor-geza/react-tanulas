function Badge({ text, tip = 'info', size = 'normal' }) {
	// 1. Szín objektum
	const tipusok = {
		info: '#3498db',     // kék
		warning: '#f39c12',  // narancssárga
		error: '#e74c3c',    // piros
		success: '#27ae60'   // zöld
	}

	// 2. Méret objektum
	const meretek = {
		kicsi: { padding: '4px 8px', fontSize: '11px' },
		normal: { padding: '6px 12px', fontSize: '13px' },
		nagy: { padding: '8px 16px', fontSize: '15px' }
	}

	
	
	// 3. Render
	return (
		<span style={{
			backgroundColor: tipusok[tip],
			color: 'white',
			borderRadius: '20px',
			display: 'inline-block',
			fontWeight: 'bold',
			margin: '4px',
			...meretek[size]
		}}>
			{text}
		</span>
	)
}

export default Badge