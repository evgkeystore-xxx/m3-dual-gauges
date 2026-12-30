# Pops Controller 3.4.26 / Virtual Screens 0.9.1
Aktualizuj dotychczasowe aplikacje, nie zmieniając ich identyfikatorów.

## Virtual Screens
Przed aktualizacją dodaj w MGU Store oficjalne źródło robertnisipeanu/idrive-apps (Releases). Wymagana zależność cluster-render 0.11.7 jest wpisana do manifestu. Po instalacji uruchom ponownie MGU. Brak źródła może uniemożliwić rozwiązanie zależności podczas aktualizacji.
- Każdy z 18 schematów ma przycisk Wybierz, zapis wyboru i pełnowymiarowy widok LIVE na ekranie głównym. Debug w pięciu kolumnach, również automatycznie po błędzie warstwy. Przywróć fabryczne usuwa wybór i zwalnia warstwę.
- Centrum licznika i widget: próba rzeczywistej nieekskluzywnej warstwy na postoju bez 15-sekundowego limitu; wymagana świeża prędkość 0 i potwierdzenie renderera. Przy ruchu, utracie sygnału, zamknięciu aplikacji lub błędzie przywracany jest stan fabryczny. Nie zastępuje ostrzeżeń ani podstawowego licznika. Na ID8 brak udokumentowanego pełnego targetu panel; HUD/nawigacja/informacje pozostają widokami LIVE na głównym ekranie.
- Dodatkowe mapowanie rozpoznanych stanów DSC i sygnału świateł drogowych/mignięcia z raportów samochodu. Niewiadome wartości nie są zgadywane.

## Pops Controller
- Raport RTT: ograniczony tekstowy widok 5 kolumn, 8 wierszy w kolumnie, stronicowanie. Usunięta funkcja trimStart (nieobsługiwana przez starsze Node). Formatowanie raz, oddzielone od bieżącego modelu i odczytów ECU. Oryginalny plik raportu pozostaje na dysku. Nie zmieniono kalibracji.
- Kamera: diagnoza 5 kolumn (renderer, Drive Recorder, interfejsy BMW, plik/meta LIVE, wykryte ścieżki). Żaden niepotwierdzony strumień lub nagranie nie jest oznaczane jako LIVE. Brak źródła pozostaje blokadą. Sam RX Drive Recorder nie udostępnia publicznie potwierdzonego wyjścia LIVE do tej aplikacji; potrzebne autoryzowane źródło i udokumentowany dekoder. Podgląd na postoju, bez przełączania fabrycznej kamery. 
- Odczyty telemetryczne aplikacji działają w ruchu bez dodatkowego limitu czasu. Nie obchodzimy zabezpieczeń obrazu kierowcy, kamery i poleceń diagnostycznych.
- Nie wykonywano prób na samochodzie. Zależność zewnętrzna nie jest dołączona jako zmodyfikowany plik binarny.

Źródła:
https://github.com/robertnisipeanu/idrive-apps/releases
https://github.com/robertnisipeanu/idrive-apps/tree/main/native/cluster-render
https://github.com/IterioDev/car-apps
