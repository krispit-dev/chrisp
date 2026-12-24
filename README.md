# Cipher · 0.1.0

Open index.html rechtstreeks in een moderne browser, of serveer de map via HTTPS. Geen build, externe scripts, cookies of server nodig. De code komt afzonderlijk. Afdrukken via het profiel opent het systeemvenster voor PDF. De eerste versie is een selectie van projecten en ervaring, geen volledige tijdlijn.

## Lokaal wijzigen (Node 22+)
1. Zet de sleutel in key.txt in de projectmap. Houd sleutel en leesbare gegevens privé.
2. Voer node open.mjs uit voor private.json. Bestaande bestanden worden niet overschreven.
3. Bewerk alleen de waarden in de JSON. Behoud de structuur en de titel met &.
4. Maak een veilige kopie van de oude sleutel. node seal.mjs vervangt key.txt door een nieuwe sleutel en werkt index.html bij. Test de nieuwe sleutel lokaal.
5. Commit alleen index.html. Controleer git status. Publiceer nooit de hele werkmap met de lokale tekstbestanden. Deel de nieuwe sleutel apart.

De sleutel ontsleutelt de ingesloten gegevens lokaal met AES-GCM. De vervormde tekens en de getekende vingerafdruk zijn decoratief. Een oude sleutel blijft werken met een oude kopie, ook in Git-historie. Geen intrekking of controle over doorgestuurde kopieën. Gebruik alleen een vertrouwde kopie van de pagina. Een gewijzigde pagina zou de ingevoerde sleutel kunnen uitlezen.
