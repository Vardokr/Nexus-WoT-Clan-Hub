<p align="center">
  <img src="docs/assets/logo-512.png" alt="NEXUS WOT CLAN HUB" width="140">
</p>

<h1 align="center">Nexus WoT Clan Hub</h1>

<p align="center">
  <b>Dein Clan. Eine Zentrale.</b><br>
  Das Clan Operations Center für World of Tanks
</p>

<p align="center">
  <a href="https://github.com/Vardokr/Nexus-WoT-Clan-Hub/releases/latest"><b>Download</b></a> ·
  <a href="#ersteinrichtung">Ersteinrichtung</a> ·
  <a href="https://vardokr.github.io/Nexus-WoT-Clan-Hub/en/">English</a> ·
  <a href="#umstieg-von-version-24-oder-älter">Umstieg von 2.4</a> ·
  <a href="https://github.com/Vardokr/Nexus-WoT-Clan-Hub/issues">Fehler melden</a>
</p>

<p align="center">
  <img src="docs/assets/dashboard.webp" alt="Dashboard von NEXUS WOT CLAN HUB" width="900"><br>
  <sub>Beispielansicht mit Demodaten</sub>
</p>

---

NEXUS WOT CLAN HUB ist eine Anwendung für Windows und Linux, auf Deutsch und Englisch, zur Verwaltung und Organisation von World-of-Tanks-Clans. Mitgliederverwaltung, Recruiting und Einsatzplanung kommen in einer gemeinsamen Oberfläche zusammen. Alle Daten liegen auf dem zentralen NEXUS-Server: keine eigene Datenbank, keine eigenen Schlüssel, Anmeldung nur mit Wargaming.

## Funktionen

- **Dashboard:** Die wichtigsten Clan-Informationen auf einen Blick.
- **Mitglieder & Personalakten:** Spielerwerte, Clan-Ränge, Notizen, Abwesenheiten und Discord-Kontaktdaten. Die Spielerkarte zeigt den Wertungsverlauf der letzten 12 Monate. Der Abgleich mit Wargaming läuft automatisch.
- **Ankündigungen & Offiziers-Aufgaben:** Mitteilungen an den ganzen Clan, nur an Offiziere oder an ausgewählte Mitglieder, und Aufgaben für die Führung, mit Desktop-Benachrichtigung.
- **Umfragen:** Abstimmen per Knopf in Discord oder in NEXUS, auf Wunsch geheim. Ab Version 3.4.2 auch für alle Clans eines Verbunds zusammen.
- **Neue Mitglieder, Dienstgrade & Inaktivität:** Probezeit und Ausbildung begleiten, Beförderungen planen, Inaktive mit Verwarnungsstufen erkennen.
- **Clan-Wächter:** Austritte und Beitritte beobachteter Clans, bewertet nach euren Anforderungsprofilen. Mehrfachauswahl, Blacklist mit Grund, CSV mit allen Werten.
- **Scouting:** Spieler nachschlagen und gegen eure Profile prüfen, clanlose Spieler nach Namensanfängen finden. „Deutsche Clans“ zeigt deutsche Clans mit freiem Platz und ihre Mitglieder.
- **Recruiting:** Bewerbungen als Liste oder Board, Spielersuche beim Anlegen, Sortieren und Hinweis auf lange liegende Bewerbungen.
- **Spiel-Mod für World of Tanks:** Offiziere merken sich Spieler per Rechtsklick fürs Recruiting und schreiben sie mit dem Text des Clans an. NEXUS installiert die Mod und hält sie aktuell (Einstellungen → Spiel-Mod). Im Gefecht zeigt und sendet sie nichts.
- **Operationen:** Kalender, Tank Intel, Meet, Manöver, Turniere, Teams und Bollwerk (Pflicht-Tracker mit Verlauf, Angebote zum Mitfahren bei voller Gruppe, Industrieressourcen).
- **Statistiken, Vorlagen & Erfolge:** Auswertungen, Nachrichtenvorlagen mit Platzhaltern und Erfolge für aktive Mitglieder.
- **Änderungsverlauf:** Wer hat wann was geändert, auch bei gelöschten Einträgen.
- **Discord-Bot:** Der NEXUS-Bot legt eigene Kanäle an und sendet alle Meldungen dorthin, auf Deutsch oder Englisch. Er vergibt Rollen, nimmt Zusagen per Knopf an und kennt Befehle wie /termine und /urlaub. Ohne Bot gehen Webhooks.
- **Clan-Verbund:** Ein Hauptclan führt bis zu vier Zweitclans mit einem Konto.
- **Live-Daten:** Änderungen anderer Mitglieder erscheinen sofort, ohne Neuladen.

## Download & Installation

1. Öffne die [Releases](https://github.com/Vardokr/Nexus-WoT-Clan-Hub/releases/latest).
2. **Windows:** Lade `NEXUS-WOT-CLAN-HUB-<Version>-Setup.exe` herunter, starte den Installer und folge den Anweisungen.
3. **Linux** (auch Steam Deck im Desktop-Modus): Lade `NEXUS-HUB-<Version>-x86_64.AppImage` herunter, markiere die Datei als ausführbar (Rechtsklick → Eigenschaften) und starte sie. Unter Ubuntu wird ggf. einmal das Paket `libfuse2` benötigt.

Dieses Repository dient der Bereitstellung von Installationsdateien und Updates.

## Ersteinrichtung

Alle Clans laufen auf dem zentralen NEXUS-Server. Jeder Clan ist über seinen Wargaming-Clan-Tag getrennt und sieht nur seine eigenen Daten.

Der Einrichtungsassistent fragt, was du bist:

1. **Ich leite den Clan** (Kommandant oder Ausführender Offizier): Mit Wargaming anmelden. Der Clan wird einmalig aktiviert, danach zeigt dir die App den **Clan-Code** im Format `XXXX-XXXX-XXXX`. Gib ihn an deine Mitglieder weiter.
2. **Ich bin Mitglied:** Clan-Code eintragen und mit Wargaming anmelden.
3. **Ich war schon dabei:** Neuer PC oder Neuinstallation: einfach mit Wargaming anmelden, ein Code ist nicht nötig.

Die Clan-Leitung kann unter **Einstellungen → Datenbank** jederzeit einen neuen Clan-Code erzeugen. Der alte Code gilt dann nicht mehr, wer schon beigetreten ist, bleibt Mitglied.

## Umstieg von Version 2.4 oder älter

Bis Version 2.4 brauchte jeder Clan eine eigene Firebase-Datenbank. Ab Version 2.5 laufen alle Clans auf dem zentralen NEXUS-Server.

- Die installierte App bekommt die neue Version als **normales Update** und startet danach einmal im neuen Einrichtungsassistenten.
- **Zuerst die Clan-Leitung:** Der Kommandant oder Ausführende Offizier wählt „Ich leite den Clan“ und gibt den Clan-Code weiter. Mitglieder können erst beitreten, wenn ihr Clan aktiviert ist.
- Die bisherigen Clan-Daten wurden auf den Server übernommen, sofern der Clan das vorab mit dem Betreiber abgesprochen hat.

## Daten & Sicherheit

- **Mitgliedschaft:** Der Server prüft bei jeder Anfrage, ob du Mitglied des Clans bist. Wer von der Clan-Leitung entfernt wird, verliert sofort den Zugang.
- **Rang von Wargaming:** Deinen Clan-Rang bestätigt Wargaming. Einige Aktionen sind der Clan-Leitung vorbehalten, zum Beispiel viele Einträge auf einmal zu löschen oder den Clan-Code zu erneuern.
- **Nichts geht verloren:** Frühere Stände der Clan-Daten bewahrt der Server 30 Tage auf. Versehentlich gelöschte oder überschriebene Daten lassen sich wiederherstellen. Dazu kommt eine tägliche Sicherung.
- **Fälschungssicherer Verlauf:** Den Änderungsverlauf schreibt der Server selbst, mit dem echten Spielernamen.
- **Ersatzdienst:** Antwortet Wargaming nicht, nutzt die App für Spielersuche und Mitgliederliste den öffentlichen Dienst [unicum.gg](https://unicum.gg).

## Updates

Die installierte Windows-Version und die Linux-AppImage suchen selbst nach Updates. Eine manuelle Prüfung findest du unter:

**Einstellungen → App Info → Nach Updates suchen**

Download und Installation werden in der Anwendung angeboten. Vor dem Neustart solltest du offene Eingaben speichern.

## Hilfe & Fehlerberichte

Die integrierte Hilfe erklärt die wichtigsten Funktionen.

Mit **Strg + Umschalt + L** öffnest du das Diagnoseprotokoll. Bei einem Fehlerbericht helfen:

- Verwendete Version (Einstellungen → App Info)
- Kurze Beschreibung und Schritte zum Nachstellen
- Screenshot oder relevanter Diagnoseauszug

[Fehler melden oder Verbesserung vorschlagen](https://github.com/Vardokr/Nexus-WoT-Clan-Hub/issues)

## Entwicklung unterstützen

Wenn dir NEXUS WOT CLAN HUB hilft, kannst du die Weiterentwicklung freiwillig unterstützen:

[Mit PayPal unterstützen](https://paypal.me/SHalbgewachs602)

## Hinweis

NEXUS WOT CLAN HUB ist ein unabhängiges Community-Projekt und kein offizielles Produkt von Wargaming. World of Tanks und zugehörige Marken gehören ihren jeweiligen Rechteinhabern.
