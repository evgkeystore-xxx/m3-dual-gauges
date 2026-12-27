# Pops Controller 3.4.11
- Debug RTT: 3 kolumny x 2 karty; pełny raport: 3 kolumny x 11 wierszy, 33 wiersze na ekran. Zachowana nawigacja, cała zawartość TX/RX i starsze raporty.
- Pełny raport pokazuje wszystkie publicznie opisane pola telemetrii z MG1.adx, dokładny identyfikator 00005C64146E06 jeżeli występuje w odpowiedzi ROM, oraz status odczytu Base/Sport.
- Weryfikacja dokumentacji: MHD+ RTT 2.0 udostępnia edycję tabel przez oficjalny plugin TunerPro, ale nie odnaleziono publicznego zweryfikowanego protokołu odczytu/zapisu tych tabel z iDrive. Raport właściciela potwierdza monitor; nie zawiera tabel. Nie ma nowych poleceń ECU ani pozorowanej regulacji. Nie zmieniono BIN.
- Testy lokalne: 3 kolumny, kompletność wszystkich wierszy i ramek, poprzednie raporty, rzeczywisty przykład danych DBG właściciela, nawigacja i regresja funkcji z 3.4.10.
Źródła: https://mhdtuning.com/products/mhd-super-license-for-s58 ; https://www.youtube.com/watch?v=_sQFUKIL_Lo ; https://pkg.go.dev/github.com/freebeamer/core/pkg/mhd
