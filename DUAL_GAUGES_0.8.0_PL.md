# M3 Dual Gauges 0.8.0 — ID8

Instalacja: zaktualizuj aplikację Dual Gauges w ten sam sposób co poprzednią
wersję z repozytorium MGU Store. Zachowano identyfikator m3_dual_gauges,
UUID, wymagania renderera i kompatybilny protokół dotyku.

- Dwa aktywne schematy Turbine i Dynamic Ring, galeria 5×2, 8 pustych miejsc.
- Ekran główny: pełny interaktywny widok aplikacji z żywymi wartościami (obszar
  poniżej natywnych statusów i powyżej klimatyzacji). Wstecz w lewym górnym rogu.
- Wybór Ekran kierowcy / Ekran główny / Oba ekrany.
- UWAGA: dokumentowany backend cluster-render dla ID8 nie oferuje celu
  pełnego licznika panel. Ekran kierowcy uruchamia wyłącznie odczyt możliwości.
  Oba ekrany uruchamia widok główny oraz odczyt możliwości licznika.
  Nie jest to podmiana fabrycznego KOMBI; nawet jeśli panel zostanie wykryty,
  na tym etapie nie zostanie wysłana scena.
- Przywróć domyślny wygląd resetuje lokalny wybór schematu i wraca do galerii;
  fabryczny licznik pozostaje niezmieniony. Brak kodowania, flashowania lub
  modyfikacji DME.
- Debug w pięciu kolumnach: zatrzymana treść, strony, odświeżanie na żądanie.
  Na postoju z potwierdzoną prędkością 0 można uruchomić skan nazw dostępnych
  getterów bez zapisywania wartości do samochodu. Wynik należy sfotografować.
- Rzeczywiste odczyty prędkości, obrotów, temperatur; próba odczytu biegu,
  paliwa i temperatury zewnętrznej. Brak lub przeterminowana wartość = --.
  Zasięg, napęd, DSC, trakcja i tryb silnika czekają na identyfikację źródeł.
  Fabryczne kontrolki bezpieczeństwa pozostają na fabrycznym liczniku.
- Obrazy w galerii to graficzne podglądy; rzeczywisty widok jest rysowany
  przy użyciu zgodnego renderera 2D i dynamicznych danych, nie statycznego zdjęcia.
- Test lokalny: renderowanie wszystkich ekranów i dwóch wariantów, celów
  dotykowych, trwałości wyboru, polityki tylko odczyt, rozpoznania backendu ID8.
  Brak testu na fizycznym BMW.

Pozostałe aplikacje i pakiety z poprzedniego ZIP nie zostały zmienione.
