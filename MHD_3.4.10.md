# Pops Controller 3.4.10
- Usunięto podpis „Konfiguracja MHD - ostatnie znane wartości” pod suwakami.
- Zachowano układ, wartości z ostatniej znanej konfiguracji, istniejące potwierdzane przełączanie slotów i sterowanie klapami. Wartości Base i Sport nie są odczytem tabel kalibracji.
- Suwaki wciąż tylko wyświetlają wartości: publiczny interfejs MapSwitch MHD pozwala przełączać zaprogramowane sloty, a MG1.adx zawiera telemetrię. Nie ma zweryfikowanego polecenia modyfikacji długości Base/Sport bezpośrednio z iDrive. Nie dodano pozorowanej regulacji ani niezweryfikowanego zapisu.
- Oficjalne RTT korzysta z TunerPro RT i MHD.dll, wymaga zgodności pliku BIN z aktualną kalibracją; obsługa określonej tabeli musi być potwierdzona. Trwałe zmiany wymagają zapisu i flashowania.
- Bez modyfikacji BIN, sterownika i innych funkcji aplikacji. Testy lokalne z symulowanym DME.
