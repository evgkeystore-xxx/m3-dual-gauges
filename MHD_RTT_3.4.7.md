# Pops Controller 3.4.7
- Zachowany interfejs główny i działające przełączanie map. Brak zmian BIN.
- Ustawienia → Debug RTT → Uruchom test RTT (dwukrotnie, na postoju) → Pełny raport. Strony raportu zawierają czas, wynik, wartości, NRC i przechwycone ramki TX/RX. Nie wymaga strony internetowej.
- Nowe raporty obejmują ramki ROM, mapy, trybu klap oraz monitora; do 64 ramek, do 128 bajtów na każdą odpowiedź TASU. Starszy raport 3.4.6 może zawierać tylko ramki monitora.
- Kamera: usunięto ekran sugerujący wybór biegu wstecznego jako własną funkcję aplikacji. Zamiast tego rzeczywisty odczyt XView3D.CurrentState, ICAM2Proxy.currentState i wykrycie obsługi wideo przez renderer. Nie zmieniamy stanu kamery ani nie pobieramy obrazu. Nie włączamy strumienia podczas jazdy. Tryb natywnej kamery BMW pozostaje nietknięty.
- Źródło potencjalnej integracji kamery: https://github.com/IterioDev/car-apps (Turn View używa dekodera mgu-camcluster, który ma opcję rear; aplikacja Turn View nie obsługuje samochodów tylko z tylną kamerą, a Drive Recorder może zgłosić rear jako dostępny). Sam dostęp do stanu kamery nie potwierdza dostępności strumienia.
- Testy lokalne: symulowane odpowiedzi TASU, poprawne/odrzucone żądania monitora, zapis i ponowne odczytanie raportu, nawigacja stron, odczyt lub odmowa dostępu kamery. Bez testu fizycznej kamery.
