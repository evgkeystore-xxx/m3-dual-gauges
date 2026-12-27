# Pops Controller 3.4.9
- MapSwitch nadal jednym dotykiem. Pomarańczowy stan oczekiwania: Uruchamianie. Potwierdzenie DME: Aktywna.
- Mapa jest monitorowana również na ekranie raportu; świeży odczyt z testu RTT uzupełnia stan aktywnej mapy.
- S58: najpierw odczyt PWM DID 64FD, w razie NRC 31 poprzedni odczyt regulowany DID 651E. 10% PWM oznacza polecenie otwarcia, 90% polecenie zamknięcia (BMW S58 technical training). Nie oznacza pomiaru fizycznego kąta. Nie zmieniono poleceń MHD ani zabezpieczeń.
- Raport RTT: dekodowanie 36 bajtów telemetrii według MG1.adx, także wcześniejszych zapisanych raportów. W logu właściciela 735 rpm, 86.56 C, 0 km/h, 27 C IAT. Dodatkowy ślad odczytu klap. Zapis raportu nie oznacza zapisu kalibracji.
- Monitor RTT nie udostępnia długości ani intensywności popsów. Etykieta ustawień flash pozostaje prawdziwa: ostatnie znane wartości; nie potwierdzono odczytu kalibracji.
- Kamera: wykrycie RFK_REARVIEW, automatyczny odczyt stanu, kontrola widoczności katalogu Drive Recorder. Nie uruchamia strumienia ani nie omija fabrycznego widoku parkowania. Należy sprawdzić, czy Drive Recorder z IterioDev/car-apps ma dostęp do tylnej kamery tego pojazdu (Turn View wymaga przedniej kamery). Instalacja Drive Recorder nie gwarantuje podglądu live w Pops Controller.
- Testy lokalne z symulowanym DME i ramką użytkownika; brak testu w samochodzie. BIN, moc i Flame Mode bez zmian.
Źródła: BMW S58 Engine technical training, sekcja 8; https://pkg.go.dev/github.com/freebeamer/core/pkg/mhd ; https://github.com/IterioDev/car-apps
