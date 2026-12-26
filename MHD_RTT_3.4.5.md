# Pops Controller 3.4.5 — zakres aktualizacji
- Zachowany układ, grafiki i istniejące elementy kontrolne wersji 3.4.4.
- Aktywny slot MHD: odczyt i potwierdzanie zmiany przez DME, ponawianie odczytu po przerwie komunikacji.
- Klapy: osobny odczyt trybu MHD (OEM/otwarta/zamknięta) i fizycznego położenia. Przycisk jest podświetlany wyłącznie na podstawie świeżego odczytu trybu.
- Historia potwierdzonych zmian slotu i trybu klap zapisywana atomowo w katalogu danych aplikacji jako mhd-observations.json. Limit 100 wpisów. Nie jest to kopia mapy ECU; zapamiętany stan nie zastępuje odczytu na żywo. Historia dostępna także w raporcie diagnostycznym.
- Zachowane ograniczenia zapisu: żadnego flashowania, zmiany pamięci kalibracyjnej, zapłonu, paliwa, zabezpieczeń ani automatycznego przywracania zapisanej mapy.
- Base/Sport: dotychczasowe wartości konfiguracji, nie odczyt bieżących tabel. Flame Mode i suwaki pozostają zablokowane. Kamera: dotychczasowe przejście do natywnego widoku BMW, bez własnego strumienia.
- MHD RTT: dostępne przez TunerPro RT i oficjalny MHD.dll; dokumentacja wymaga zapisania BIN i flashowania dla trwałości zmian. Publiczny ADX dotyczy monitorowania, nie udostępnia zweryfikowanego protokołu zapisu kalibracji dla iDrive. Bez takiego interfejsu nie wykonujemy zapisu ani odczytu tabel RTT.
- Testy lokalne: symulowane odpowiedzi TASU/DME, zmiana slotu z potwierdzeniem, zmiana stanu zewnętrzna, odmowa odczytu, błędna identyfikacja ROM, nieprawidłowe potwierdzenie, zapis i ponowne otwarcie historii, odrzucanie niezatwierdzonych komend. Test składni JS. Brak testu na fizycznym samochodzie.

Źródła:
- https://docs.google.com/document/d/1zXaZiL5U3ct5w9vZmC9cWTOudiidkQqfU2DNGahGsIs/edit
- https://github.com/dmacpro91/BMW-XDFs
- https://github.com/cauliflowermossgrape/idrive7-apps/blob/main/apps/live_adjustments/README.md
- https://pkg.go.dev/github.com/freebeamer/core/pkg/mhd
