# Pops Controller 3.4.34
- Ustawienia: Komunikaty i błędy oraz Klocki / EPB.
- Odczyt UDS DTC z DME oraz próba odczytu z adresów 0x18 i 0x29, z identyfikacją adresu, statusem i osobnym błędem komunikacji; odczyt MIL przez OBD. Nie są to potwierdzone identyfikacje wszystkich sterowników G80.
- Kasowanie całej pamięci DME tylko po naprawie, przy aktualnym odczycie bez aktywnych usterek, zerowej prędkości i zerowych obrotach, z potwierdzeniem użytkownika i ponownym odczytem. Kasowanie może usunąć dane diagnostyczne i wyzerować gotowość emisji. Nie kasuje pojedynczych kodów lub innych sterowników.
- Recall: informacja o oficjalnym Statusie pojazdu BMW / My BMW / wyszukiwarce VIN. Brak potwierdzonego odczytu listy kampanii w MGU. Nie ukrywa komunikatów.
- EPB: odczyt DTC adresu DSC. Nie wysyła poleceń cofania zacisków: nie znaleziono zweryfikowanej procedury DSCi G80.
- Bez zmian w pozostałych aplikacjach, mapach MHD i ustawieniach klap. Kod przetestowany na symulowanych odpowiedziach TASU, nie na rzeczywistym pojeździe.
