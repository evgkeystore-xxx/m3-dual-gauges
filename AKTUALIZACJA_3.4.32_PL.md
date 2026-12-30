# Aktualizacja: Pops 3.4.32 / Virtual Screens 0.9.7
- QR w debugach: raport pełny na telefonie, Copy all, TXT, powiększenie, zmiana IP (jeśli kilka adresów), odświeżenie i powrót. MGU i telefon muszą mieć łączność lokalną; internet nie jest potrzebny. Kod ważny 10 minut. Usługa m3-suite-diagnostics 1.1.0, port 8471.
- Virtual Screens korzysta dodatkowo z BMW Light, osobne piktogramy, brak RAW na wskaźniku paliwa. Procent z litrów przy braku OBD oznaczony jako szacowany (59 l dla G80). Nieznane sygnały pozostają nieznane.
- Warstwy nieekskluzywne HUD, mapa, guide, widget i centrum mogą działać w ruchu, o ile renderer i aktualne dane je dopuszczają. Zachowane fabryczne kontrolki. Popup na postoju. Brak pełnego panelu w ID8.
- Kamera: pasywna próba wykorzystania Rear AVB także przy potwierdzonym DR_STANDBY/DR_ACTIVE; brak wymuszania stanu kamery. Jeżeli strumień nie jest nadawany, brak LIVE. Kamera OEM pozostaje priorytetem.
- RTT: zidentyfikowano XDF dla ROM 00005C64146E06 z tabelami Base/Sport. Offsety pliku BIN nie są potwierdzonymi adresami odczytu live. Brak wyświetlania fikcyjnych danych i zapisów DME.
- Test lokalny: generowanie QR, wyświetlanie obu wielkości, strona WWW, token i jego wygaśnięcie. Brak dostępu do samochodu w trakcie przygotowania aktualizacji.
