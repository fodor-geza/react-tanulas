import type { Modul, NaploBejegyzes, Honap, VisszateroHiba } from './tipusok'
import { kezdoNap } from './datumok'

export const honapok: Honap[] = [
	{ nev: 'aug.', kezdet: kezdoNap },
	{ nev: 'szept.', kezdet: new Date('2026-09-01') },
	{ nev: 'okt.', kezdet: new Date('2026-10-01') },
	{ nev: 'nov.', kezdet: new Date('2026-11-01') },
	{ nev: 'dec.', kezdet: new Date('2026-12-01') },
]

export const modulok: Modul[] = [
	{ szam: 1, nev: 'React alapok' },
	{ szam: 2, nev: 'Adatkezelés a valóságban' },
	{ szam: 3, nev: 'Formok, teljesítmény, kompozíció' },
	{ szam: 4, nev: 'Mini-projekt: Bejegyzéskezelő' },
	{ szam: 5, nev: 'TypeScript' },
	{ szam: 6, nev: 'Szerveres adat: TanStack Query' },
]

// A tanulasi-naplo.md alapján. A javitasiKorok mező csak ott szerepel,
// ahol a napló hibajavítási köröket rögzített.
export const naplo: NaploBejegyzes[] = [
	{ sorszam: 1, modul: 1, datum: new Date('2026-08-10'), leckeCim: 'Mi a React, JSX, első komponens' },
	{ sorszam: 2, modul: 1, datum: new Date('2026-08-11'), leckeCim: 'Props' },
	{ sorszam: 3, modul: 1, datum: new Date('2026-08-13'), leckeCim: 'State' },
	{ sorszam: 4, modul: 1, datum: new Date('2026-08-17'), leckeCim: 'Feltételes UI, vezérelt űrlapmezők' },
	{ sorszam: 5, modul: 1, datum: new Date('2026-08-17'), leckeCim: 'Listák state-ben (elkezdve)' },
	{ sorszam: 6, modul: 1, datum: new Date('2026-09-07'), leckeCim: 'Listák state-ben (befejezve)' },
	{ sorszam: 7, modul: 1, datum: new Date('2026-09-07'), leckeCim: 'Lifting state up' },
	{ sorszam: 8, modul: 1, datum: new Date('2026-09-08'), leckeCim: 'useEffect' },
	{ sorszam: 9, modul: 1, datum: new Date('2026-09-08'), leckeCim: 'useEffect cleanup', javitasiKorok: 2 },
	{ sorszam: 10, modul: 1, datum: new Date('2026-09-08'), leckeCim: 'useRef', javitasiKorok: 3 },
	{ sorszam: 11, modul: 1, datum: new Date('2026-09-08'), leckeCim: 'Komponensek fájlokra bontása' },
	{ sorszam: 12, modul: 1, datum: new Date('2026-09-08'), leckeCim: 'Komponensek kiszervezése (Claude végezte)' },
	{ sorszam: 13, modul: 1, datum: new Date('2026-09-08'), leckeCim: 'Context API', javitasiKorok: 3 },
	{ sorszam: 14, modul: 1, datum: new Date('2026-09-08'), leckeCim: 'Custom hookok', javitasiKorok: 2 },
	{ sorszam: 15, modul: 2, datum: new Date('2026-09-14'), leckeCim: 'Adatlekérés fetch-csel', javitasiKorok: 5 },
	{ sorszam: 16, modul: 2, datum: new Date('2026-09-14'), leckeCim: 'React Router', javitasiKorok: 2 },
	{ sorszam: 17, modul: 2, datum: new Date('2026-09-16'), leckeCim: 'useParams', javitasiKorok: 4 },
	{ sorszam: 18, modul: 2, datum: new Date('2026-09-21'), leckeCim: 'POST kérés, form', javitasiKorok: 6 },
	{ sorszam: 19, modul: 3, datum: new Date('2026-09-23'), leckeCim: 'Form-validáció', javitasiKorok: 2 },
	{ sorszam: 20, modul: 3, datum: new Date('2026-09-28'), leckeCim: 'Kompozíció, children', javitasiKorok: 1 },
	{ sorszam: 21, modul: 3, datum: new Date('2026-09-28'), leckeCim: 'useMemo és useCallback', javitasiKorok: 5 },
	{ sorszam: 22, modul: 4, datum: new Date('2026-10-01'), leckeCim: 'Bejegyzéskezelő: lista és keresés', javitasiKorok: 4 },
	{ sorszam: 23, modul: 4, datum: new Date('2026-10-01'), leckeCim: 'Bejegyzéskezelő: részletnézet' },
	{ sorszam: 24, modul: 4, datum: new Date('2026-10-01'), leckeCim: 'Bejegyzéskezelő: új bejegyzés', javitasiKorok: 1 },
	{ sorszam: 25, modul: 4, datum: new Date('2026-10-01'), leckeCim: 'Bejegyzéskezelő: szerkesztés, törlés', javitasiKorok: 4 },
	{ sorszam: 26, modul: 4, datum: new Date('2026-10-02'), leckeCim: 'Bejegyzéskezelő: Panel, csiszolás', javitasiKorok: 1 },
	{ sorszam: 27, modul: 5, datum: new Date('2026-10-02'), leckeCim: 'TypeScript bevezetés' },
	{ sorszam: 28, modul: 5, datum: new Date('2026-10-12'), leckeCim: 'React-napló: típusok és adatok', javitasiKorok: 5 },
	{ sorszam: 29, modul: 5, datum: new Date('2026-10-14'), leckeCim: 'React-napló: lista, CSS, csoportosítás', javitasiKorok: 7 },
	{ sorszam: 30, modul: 5, datum: new Date('2026-10-15'), leckeCim: 'React-napló: a kockás rács', javitasiKorok: 8 },
	{ sorszam: 31, modul: 5, datum: new Date('2026-10-20'), leckeCim: 'React-napló: feliratok, akadálymentesség', javitasiKorok: 10 },
	{ sorszam: 32, modul: 5, datum: new Date('2026-10-21'), leckeCim: 'React-napló: hibák blokk, dinamikus rács', javitasiKorok: 8 },
	{ sorszam: 33, modul: 5, datum: new Date('2026-10-28'), leckeCim: 'Bejegyzéskezelő TypeScriptben', javitasiKorok: 10 },
	{ sorszam: 34, modul: 5, datum: new Date('2026-10-29'), leckeCim: 'Belépési pont TS-ben, generikus típusok', javitasiKorok: 8 },
	{ sorszam: 35, modul: 5, datum: new Date('2026-10-30'), leckeCim: 'Discriminated union, exhaustiveness check', javitasiKorok: 2 },
	{ sorszam: 36, modul: 5, datum: new Date('2026-11-02'), leckeCim: 'useReducer: TeendoLista', javitasiKorok: 6 },
	{ sorszam: 37, modul: 5, datum: new Date('2026-11-03'), leckeCim: 'useReducer a részletnézetben, első tesztek', javitasiKorok: 6 },
	{ sorszam: 38, modul: 5, datum: new Date('2026-11-04'), leckeCim: 'Komponenstesztek, fetch mockolása', javitasiKorok: 3 },
	{ sorszam: 39, modul: 5, datum: new Date('2026-11-11'), leckeCim: 'Kimenő kérés ellenőrzése, hookteszt', javitasiKorok: 3 },
	{ sorszam: 40, modul: 5, datum: new Date('2026-11-12'), leckeCim: 'Kiadásfigyelő: tervezés, típusok, reducer', javitasiKorok: 6 },
	{ sorszam: 41, modul: 5, datum: new Date('2026-11-13'), leckeCim: 'Kiadásfigyelő: előbb a teszt, lista komponens', javitasiKorok: 11 },
	{ sorszam: 42, modul: 5, datum: new Date('2026-11-16'), leckeCim: 'Kiadásfigyelő: űrlap, validáció, szűrő', javitasiKorok: 8 },
	{ sorszam: 43, modul: 5, datum: new Date('2026-11-17'), leckeCim: 'Kiadásfigyelő: összesítés, űrlapteszt', javitasiKorok: 2 },
	{ sorszam: 44, modul: 5, datum: new Date('2026-11-18'), leckeCim: 'Kiadásfigyelő: módosítás, listateszt', javitasiKorok: 10 },
	{ sorszam: 45, modul: 5, datum: new Date('2026-11-19'), leckeCim: 'Kiadásfigyelő: mentés, típusőr, saját hook', javitasiKorok: 10 },
	{ sorszam: 46, modul: 5, datum: new Date('2026-11-25'), leckeCim: 'Kiadásfigyelő lezárása, Modul 5 ismétlés', javitasiKorok: 2 },
	{ sorszam: 47, modul: 6, datum: new Date('2026-11-27'), leckeCim: 'TanStack Query: hűtő, useQuery, staleTime', javitasiKorok: 2 },
	{ sorszam: 48, modul: 6, datum: new Date('2026-11-30'), leckeCim: 'Részletnézet: useMutation, hűtő a tesztekben', javitasiKorok: 9 },
	{ sorszam: 49, modul: 6, datum: new Date('2026-12-01'), leckeCim: 'Modul 6 lezárása, kitétel GitHub Pages-re', javitasiKorok: 8 },
]

// A tanulasi-naplo.md „Hibajavítási folyamat” részeiből. Egy session többször
// is szerepelhet, ha ott ugyanaz a hibatípus többször előjött.
export const visszateroHibak: VisszateroHiba[] = [
	{ nev: 'Korábbi fájlból ottmaradt név', pelda: 'setFelhasznalok(adat)', elofordulasok: [13, 18, 25, 29, 32, 33, 37, 37, 40, 41, 42, 42, 43, 44, 44, 45, 45, 48, 48, 49, 49, 49] },
	{ nev: 'Függvényhívás átadás helyett', pelda: 'onClick={f()}', elofordulasok: [10, 25, 25, 44] },
	{ nev: 'A kezdőérték és az összehasonlítás nem illik össze', pelda: "hiba != ''", elofordulasok: [17, 22, 24] },
	{ nev: 'Idézőjel a backtick helyett', pelda: "'/posts/${id}'", elofordulasok: [15, 25, 31] },
	{ nev: 'Érvénytelen HTML-beágyazás', pelda: '<p><div>…</div></p>', elofordulasok: [15, 20, 29, 41, 43, 49] },
	{ nev: 'A CSS csendben eldobott egy sort', pelda: 'color: tinta;', elofordulasok: [29, 29, 31, 32] },
	{ nev: 'A gyerek a szülő osztálynevét kapta', pelda: '<span className="honapok">', elofordulasok: [29, 31] },
]
