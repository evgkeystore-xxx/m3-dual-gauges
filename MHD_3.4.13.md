# Pops Controller 3.4.13 – poprawka stabilności
- Baza poprzedniej wersji 3.4.11, cofnięte dodatkowe próby z 3.4.12 i szybsze sondowanie kamery.
- Przywrócone kolorowe suwaki Base/Sport, domyślne wartości z ostatniej znanej konfiguracji (nie odczyt DME), status DLG=NO. Brak zapisu kalibracji.
- Ekran RTT rysowany tylko po zmianie stanu, nie cyklicznie 6 FPS. Odczyty telemetrii i mapy w tle wstrzymane na karcie RTT i raportu; po wyjściu są wznawiane. W przypadku utraty widoczności karta wraca do strony głównej. Nowy plik raportu; poprzedni pozostaje bez zmian.
- Raport w 3 kolumnach. Błędy odczytu są wyświetlane, a nie interpretowane jako dane. Test lokalny: 4 profile, 1000 powtórzeń statycznej klatki (jedna wysłana), nawigacja, wstrzymanie/wznowienie telemetrii, uszkodzony stary raport, timeout odczytu klap. Brak testu na fizycznym MGU; przyczyna crashu niepotwierdzona bez logów urządzenia.
- Bez nowych komend DME, bez modyfikacji BIN, bez zmian Flame Mode. Kamera pozostaje w diagnostyce, bez obrazu live.
