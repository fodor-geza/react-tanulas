import useMasodpercSzamlalo from './useMasodpercSzamlalo'

function Idozito() {
	const { masodperc, fut, futChange, nullaz } = useMasodpercSzamlalo()
	return (
		<>
			<br />
			<p>Eltelt idő: {masodperc} másodperc</p>
			<button onClick={futChange}>{fut ? 'Leállítás' : 'Indítás'}</button>
			<button onClick={nullaz}>Nullázás</button>
		</>
	)
}

export default Idozito
