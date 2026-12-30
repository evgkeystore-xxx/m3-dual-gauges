# Aktualizacja: Pops 3.4.31 / Virtual Screens 0.9.6
- HUD: trzy indywidualne wzory 353×203, przezroczyste tło, RPM/bieg bez dublowania prędkości OEM.
- Routing: main→m3virtual, map→map, widget→widget, hud→hud, guide→guide, popup→popup. ID8 nie oferuje panelu pełnego; fabryczne kontrolki pozostają.
- W tle i Autostart są zapisywane osobno dla obszaru. Sesje ponawiane na postoju z aktualnymi danymi. Popup tylko w aktywnej aplikacji. Pierwszy wybór widgetu w menu widoków kierowcy jest wymagany przez BMW; remember prosi renderer o zapamiętanie. Start OAP zależy od MGU.
- Kamera: automatyczny OEM Rear, bez pola RTSP. Bridge 1.2.0 wymaga oficjalnych narzędzi IterioDev Turn View 0.11.1 i Drive Recorder player 1.2.6 z dostępnego repozytorium MGU Store oraz mgu-deploy 0.7.11. Nie zawiera ich kopii. Warunkiem LIVE jest aktywny kanał Rear i aktualne ramki; brak potwierdzenia nie jest obrazem LIVE. Nie uruchamia na siłę kamery fabrycznej, nie nadpisuje widoku cofania, podgląd tylko na postoju.
- RTT: monitor i raport działają niezależnie od odczytu tabel. Base/Sport bez definicji kalibracji ROM 00005C64146E06 pozostaje nieznane, nie pokazuje fikcyjnych wartości. Nie zapisuje DME w ramach diagnostyki.
- VTG/GHAS: brak potwierdzonych sygnałów i interfejsu zapisu, brak sztucznych procentów.
- Test lokalny składni i renderowania nie zastępuje walidacji na MGU.
