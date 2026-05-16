# Blauberg Fan Card

Eine Custom Lovelace Card für die Blauberg Wifi Lüftungsanlage.

## Installation mit HACS

1. HACS öffnen
2. Frontend → Custom Repositories
3. URL einfügen: `https://github.com/wintermute11/Custom-Card-Blauberg-Freshbox-100-Wifi"
4. "Lovelace" wählen → Erstellen
5. Blauberg Fan Card installieren
6. Home Assistant neu starten

## Verwendung

```yaml
type: custom:blauberg-fan-card
entity: fan.luftung
```

## Anforderungen

- Home Assistant 2024.1.0+
- Blauberg WiFi Integration
