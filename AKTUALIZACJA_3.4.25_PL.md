# Virtual Screens 0.9.0 / Pops Controller 3.4.25
## Instalacja
Aktualizuj aplikacje z tego samego źródła repozytorium MGU Store. Identyfikatory aplikacji pozostają bez zmian. Archiwum zawiera pełne źródłowe pakiety, gotowe do budowania przez mgu-deploy na MGU.

### Virtual Screens
- Dodatkowe: 6 obszarów × 3 warianty (Turbine GT, Dynamic Ring, Circuit RS), wykonane z własnych zasobów graficznych. 2 pierwotne schematy nadal obecne.
- Ekran główny: każdy schemat ma podgląd z rzeczywistych danych. Miniatury mają przykładowe wartości.
- Centrum licznika (map) i widget: opcjonalny test 15 sekund przez cluster-render 1. Na postoju, przy świeżym sygnale prędkości 0. Nie wymusza zajęcia obszaru, nie korzysta z exclusivity, ustępuje fabrycznej zawartości. Potwierdzenie „WYŚWIETLONY” wyłącznie po zdarzeniu zwrotnym renderera.
- HUD, nawigacja i informacje: podglądy na ekranie głównym. Nie przejmują nawigacji, ostrzeżeń ani HUD. Nie modyfikują firmware.
- Po zakończeniu testu, opuszczeniu aplikacji, wykryciu ruchu lub braku sygnału: wysłanie drop i zamknięcie socketu. Przywracanie z przycisku. Nie zapisuje zmian KOMBI.
- W ustawieniach Debug można sprawdzić dostępność renderera. W poprzednim raporcie socket nie istniał. W MGU Store sprawdź narzędzie cluster-render ze źródła robertnisipeanu/idrive-apps. Maps on cluster również instaluje to narzędzie jako zależność, ale ma własne modyfikacje CarPlay/Android Auto, które nie są częścią tej aktualizacji. Nie włączaj równocześnie innych aplikacji przejmujących ten obszar.
- Pełny panel ID8 nie jest udokumentowany jako dostępny. Nie testowałbym warstwy w ruchu; społecznościowy renderer odnotował przypadki utraty komunikacji z KOMBI. Kod ma blokadę testu w ruchu, co nie zastępuje walidacji na pojeździe.

### Pops Controller
- Własny ekran kamery LIVE, korzystający z protokołu MGVF/I420 mgu-render 4. Bez przełączania na fabryczny widok BMW. Czeka na świeże, zmieniające się klatki z jawnego źródła. Nie odtwarza ostatniego nagrania.
- Źródło i debug: sprawdzenie interfejsów XView3D, ICAM2Proxy, obecności aplikacji, pliku jednostki RX oraz playera. Przy braku źródła obraz pozostaje pusty, a na ekranie jest status.
- Drive Recorder IterioDev 2.5.1 i player 1.2.6: zainstaluj/aktualizuj tylko ich oficjalne pakiety. Projekt potwierdza test 360° na G82 ID8, nie potwierdza tylnej kamery jako samodzielnego źródła LIVE. Drive Recorder nagrywa strumień i odtwarza nagrania; nie znaleziono publicznego interfejsu wydawania klatek na żywo do innej aplikacji. Samo zainstalowanie go nie uruchamia obrazu w Pops.
- Własny most wejściowy jest w tools/rear-live/rear-live.js. To opcja dla osobnego, autoryzowanego dekodera kamery działającego na MGU (640x360 I420, rekomendowane 10 kl./s). Wymaga rzeczywistego źródła i dekodera; nie jest sterownikiem OEM. Przekazuje klatki przez stdin, zapisuje zgodny z rendererem plik /dev/shm/mgu-video-pops-rear i metadane aktualności /dev/shm/pops-rear-live.json. Nie instaluje usługi ani nie uzyskuje dodatkowych uprawnień sam.
- Jeśli masz własną kamerę RTSP i dostępny FFmpeg na MGU, można dostarczyć strumień do mostu (wyłącznie z autoryzowanego źródła):
  ffmpeg -i "$REAR_CAMERA_RTSP" -an -vf scale=640:360,fps=10 -pix_fmt yuv420p -f rawvideo pipe:1 | node tools/rear-live/rear-live.js
  Na rzeczywistym MGU trzeba potwierdzić dostępność FFmpeg, prawa właściciela pliku oraz działanie z mgu-render. Nie uruchamia to tylnej kamery BMW samo z siebie.
- Podgląd testowy tylko przy świeżym sygnale prędkości 0; nie zastępuje systemu parkowania.

## Walidacja
Lokalna składnia JS, 18 miniatur i renderowanie bez danych, widoki galerii/debug/kamery, symulowane hello/layer/F/drop w protokole cluster-render, walidacja nagłówka MGVF i odrzucanie nieaktualnych/nieprawidłowych źródeł. Testy nie były wykonywane na MGU ani w samochodzie.
## Źródła
- https://github.com/robertnisipeanu/idrive-apps/tree/main/native/cluster-render
- https://github.com/robertnisipeanu/idrive-apps/blob/main/native/cluster-render/PROTOCOL.md
- https://github.com/robertnisipeanu/idrive-apps/issues/395
- https://github.com/robertnisipeanu/mgu-store/blob/main/native/mgu-render/PROTOCOL.md
- https://github.com/IterioDev/car-apps
