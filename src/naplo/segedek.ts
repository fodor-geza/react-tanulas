function utolsoElem<T>(tomb: T[]): T | undefined {
	return tomb[tomb.length - 1]
}

export default utolsoElem