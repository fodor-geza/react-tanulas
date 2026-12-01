interface KosarJelzoProps{
	szam: number
}

function KosarJelzo({szam}: KosarJelzoProps) {
	return <p>Kosárban: {szam} db</p>
}

export default KosarJelzo