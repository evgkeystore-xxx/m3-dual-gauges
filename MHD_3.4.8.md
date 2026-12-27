# Pops Controller 3.4.8
- Bezpośredni wybór MAP 1–4 i OEM/Niskie/Średnie/Wysokie. Jeden dotyk, bez drugiego przycisku.
- Usunięta lokalna blokada prędkości tylko dla istniejącego polecenia MHD MapSwitch; identyfikacja ROM, jawny dotyk, widoczność aplikacji, odpowiedź DME i odczyt aktywnego slotu wciąż wymagane. Intencja wygasa po 10 sekundach. Nie ma ponawiania zapisu w tle.
- Pasek wyświetla potwierdzoną aktywną mapę; cykliczne odczyty nie zmieniają tekstu. Nieudana zmiana pozostawia informację o braku potwierdzenia.
- Klapy, RTT i pozostałe zabezpieczenia bez zmian. Nie zmieniono BIN, kalibracji ani Flame Mode.
- MHD dokumentuje on-the-fly mapswitch: https://data.mhdtuning.com/downloads/MHD%20User%20Guide.pdf (str. 44). To nie jest potwierdzenie działania konkretnego polecenia z iDrive w jadącym samochodzie.
- Testy lokalne z symulowanym DME: selekcja, odpowiedź pozytywna/negatywna, odczyt, wygasanie polecenia, równoległy polling, brak drugiego przycisku, stabilny pasek, wcześniejsze testy raportu RTT. Nie testowano na pojeździe. Interakcje z ekranem na postoju lub przez pasażera.
