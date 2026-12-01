export function formazottOsszeg(osszeg :number): string{
	return (osszeg).toLocaleString('hu-HU') + '\u00A0Ft'
}