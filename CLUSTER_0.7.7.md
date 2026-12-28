# Dual Gauges 0.7.7 — diagnostyka Cluster/HUD

1. Na postoju w MGU Store dodaj źródło robertnisipeanu/idrive-apps (Releases), jeśli jeszcze nie ma cluster-render. Zainstaluj narzędzie cluster-render, jeśli Store udostępnia je osobno; źródło oferuje też aplikację Maps on cluster wraz z zależnością cluster-render. Nie włączaj żadnej dodatkowej poprawki CarPlay ani mapy do tego testu. Uruchom ponownie MGU tylko jeśli Store o to poprosi.
2. Zaktualizuj M3 Dual Gauges z tej paczki. Pops Controller 3.4.14 zachowany bez zmian.
3. Ustawienia → LICZNIK / HUD → SPRAWDŹ PANEL. Prześlij zdjęcie ekranu z wynikiem.
4. Wysyłany jest wyłącznie handshake hello, protokół 1. Brak zmian scen, warstw, pamięci, kodowania, DME i grafiki zegarów; po 3 sekundach połączenie kończy się. PANEL WYKRYTY oznacza wyłącznie reklamowaną powierzchnię, nie potwierdzenie jej fizycznego renderowania. PANEL NIEDOSTĘPNY oznacza brak powierzchni w odpowiedzi.
5. Symulowane testy odpowiedzi ID7 i ID8, fragmentacja, błąd formatu, timeout, brak usługi, test przycisków i rasteryzacji ekranu przeszły. Brak fizycznego testu w G80.
Źródła: https://github.com/robertnisipeanu/idrive-apps ; https://github.com/ALMSTRA/idv7lol/blob/main/docs/architecture/RENDERER.md ; https://github.com/ALMSTRA/idv7lol/blob/main/docs/compatibility/COMPATIBILITY.md
