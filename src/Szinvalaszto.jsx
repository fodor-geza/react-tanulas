import { useState } from 'react'

function Szinvalaszto() {
	const [szin, setSzin] = useState('red')

	return (
		<>
			<br />
			<select value={szin} onChange={(event) => setSzin(event.target.value)}>
				<option value="red">red</option>
				<option value="green">green</option>
				<option value="blue">blue</option>
				<option value="black">black</option>
			</select>

			<p style={{color: szin, fontWeight: szin === 'black' ? 'bold' : 'normal'}}>A kiválasztott szín: {szin}</p>
		</>
	)
}

export default Szinvalaszto
