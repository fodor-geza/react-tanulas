function hibaSzoveg(elkapott: unknown): string {
	if (elkapott instanceof Error) {
		return elkapott.message
	} else {
		return 'Ismeretlen hiba történt'
	}
}

export default hibaSzoveg