# Aktualizacja 3.4.4
- Wybór MAP 1–4 lub poziomu intensywności pokazuje profil bez zmiany DME. Przycisk Wybierz zatwierdza przełączenie na postoju. Wybrana oznacza slot potwierdzony odczytem.
- Długość Base/Sport pozostaje prezentacją ostatniej znanej konfiguracji flash MHD, nie ma potwierdzonego polecenia edycji na żywo.

# Aktualizacja 3.4.3
- Nowy wspólny przełącznik intensywności OEM / Niskie / Średnie / Wysokie. Logika MHD, Flame Mode i pozostałe funkcje bez zmian.

# Aktualizacja 3.4.2
- Przyciski górne MAP 1–4 bez nazw profili.
- Nowy wybór intensywności: OEM / Niska / Średnia / Wysoka odpowiada mapom MHD 1–4. Wybór przełącza cały slot po podwójnym potwierdzeniu i odczycie DME. Nie jest niezależną edycją agresywności aktualnego slotu.
- Przywrócono wygląd Flame Mode z trzema pierwotnymi suwakami; pozostaje zablokowany (wartości zachowane z ustawień aplikacji, nie odczyt ECU).

# Aktualizacja Pops Controller 3.4.1 — oryginalna szata 2.8

Baza: przekazany m3-dual-gauges-main.zip. Zachowano oryginalne grafiki, ikony, kolory, układ i pozostałe aplikacje. Zastąpiono wyłącznie funkcje Pops Controller związane z mapami, kamerą i kontrolą klap.

- Zaktualizuj zawartość istniejącego repozytorium MGU Store, odśwież katalog, wybierz Pops Controller 3.4.4.
- Nie flashuj BIN. MHD MultiMap musi być już aktywne w aucie.
- Zaparkuj, wybierz P, dotknij MAP 1–4, ponownie dotknij w celu potwierdzenia. Jeżeli DME potwierdzi odczyt nowego slotu, będzie aktywny. Zmiana przez BC jest odczytywana podczas wyświetlania strony Mapy.
- Zapisane wartości Base/Sport i agresywność to ostatnia znana konfiguracja MHD. Nie są odczytem kalibracji i nie są edytowane w czasie jazdy.
- Flame Mode zablokowany. Kamera tylna: aplikacja może zwolnić swoją nakładkę, po czym fabryczny przycisk parkowania BMW / bieg R na postoju otwiera widok BMW. Nie potwierdzono możliwości osadzenia sygnału w aplikacji.
- Kod MapSwitch sprawdzono na symulowanych odpowiedziach TASU, nie na rzeczywistym DME/MGU użytkownika. Nie używa sesji programowania ani flashowania. Źródło protokołu: https://github.com/cauliflowermossgrape/idrive7-apps/blob/main/apps/live_adjustments/README.md

## Poprzednia instrukcja oryginalnej wersji 2.8
# BMW M3 Pops Controller — wersja 2.8.0

Paczka do wgrania do istniejącego repozytorium `evgkeystore-xxx/m3-dual-gauges`, gałąź `main`.
Prześlij zawartość archiwum, a nie sam ZIP. W MGU Store odśwież źródło i wybierz aktualizację `ks_pops_controller@2.8.0`.

## Co zmieniono
- Przebudowany natywny interfejs. Nie ma pełnoekranowego zdjęcia udającego aplikację.
- Lepsze wtopienie oryginalnych grafik wydechu i płomienia (oddzielne półprzezroczyste obrazy).
- Ekran kamery: zdjęcie parkingu jako **DEMO** przy niedostępnym strumieniu OEM; nie jest to obraz z samochodu.
- Widok danych LIVE — brak sygnału to `--`, nie sztuczne 0. `DANE CZĘŚCIOWE` przy niepełnych danych.
- Ograniczona częstotliwość rysowania przy dotyku; obsługa wyjątków renderera.
- Ograniczenie ponawianych błędnych żądań OBD, brak automatycznego odpytywania klapy co 3 sekundy.
- Mniejsza liczba zapisów logów przy ruchu palca.
- Diagnostyka pełna w pięciu kolumnach z numerami stron.

## Granice funkcjonalne
- Zapisane profile Pops/Flame są lokalnymi nastawami UI. **Nie ma weryfikowanego API zmiany burble/Flame w MHD.**
- Brak potwierdzonego interfejsu OEM kamery. W tej wersji nie uzyskano rzeczywistego wideo.
- Nie odczytano mapy ECU; przycisk kopii oznacza wyłącznie kopię ustawień aplikacji.
- Aplikacja nie flashuje ECU i nie przełącza map.
- Testy wykonane lokalnie z symulowanymi źródłami MGU; nie testowano na samochodzie.

## Diagnostyka
W Ustawieniach otwórz Diagnostykę i sprawdź komunikaty:
`OBD_BUSY`, `TASU_CONNECT`, `CDS_CONNECT`, `CAMERA_OEM_UNAVAILABLE`, `RENDER_FRAME_RECOVERED`.
Jeśli dane silnika nie płyną, nie zwiększaj częstotliwości OBD ręcznie. W szczególności
`APP_REQUEST_TEMPORARILY_NOT_ACCEPTED` wskazuje, że system odmówił obsługi żądania w tej chwili.

Instalacja i testy tylko na postoju. Zewnętrzna diagnostyka nie zastępuje narzędzia BMW.
