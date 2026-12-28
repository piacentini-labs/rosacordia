# Vollständige Aufgaben: Atelier, Projektgedächtnis, fortsetzbares Video

Diese Anleitung stellt die Funktionen vor, die mehrere Werkzeuge nacheinander verwenden, um Ihnen eine vollständige Arbeit zu liefern, ohne etwas vorzutäuschen.

## 1. Das Atelier 🧩 — eine Anfrage, mehrere echte Schritte

Klicken Sie im Eingabefeld auf **🧩** (oder beginnen Sie Ihre Nachricht mit `/atelier`) und beschreiben Sie die Arbeit:

> /atelier Analysiere diesen Bericht, suche die fehlenden Informationen, erstelle eine illustrierte Zusammenfassung und bereite eine Audiofassung vor.

Die App erstellt einen Plan und führt ihn Schritt für Schritt aus:

- 📄 **Angehängte Dokumente lesen** (fügen Sie sie vor dem Senden mit 📎 hinzu);
- 🔎 **Im Internet suchen**: Das Modell schlägt Suchanfragen vor, die Seiten werden wirklich gelesen;
- 📝 **Zusammenfassung verfassen**: Quellen als [1], [2]… genannt; was nicht möglich war, wird gemeldet;
- 🖼️ **Illustrieren** (wenn Sie ein Bild verlangen);
- 🔊 **Audiofassung** (wenn Sie eine verlangen);
- ✔️ **Prüfen**: Verweise [n] vorhanden, Quellen wirklich genannt, Illustration und Audio wirklich erstellt.

Jeder Schritt zeigt seinen Status: ⏳ wartet, ▶️ läuft, ✅ abgeschlossen, ⚠️ fehlgeschlagen (mit der Ursache), ⛔ nicht möglich (keine Engine). Ein fehlgeschlagener Schritt hält die anderen nicht auf; **🔁 Diesen Schritt wiederholen** startet nur diesen Schritt neu. Wird die App während eines Ateliers geschlossen, öffnen Sie den Chat wieder: **▶ Atelier fortsetzen** erledigt nur, was noch fehlt.

Die fertige Zusammenfassung erscheint wie eine normale Antwort: Sie können sie exportieren (⤓ Exportieren: Word, PDF…), anhören (🔊) oder merken (🧠).

## 2. Das Projektgedächtnis 🧠

Ein von den Unterhaltungen getrenntes Gedächtnis für das, was von einem Chat zum anderen gültig bleiben soll: Entscheidungen, Ziele, Vorlieben, Referenzdateien, Aufgaben, Ergebnisse.

- Schreiben Sie **„Merke dir, dass …“** (oder „Merke dir: …“): Der Eintrag wird hinzugefügt, ohne das Modell aufzurufen.
- Unter einer Antwort: **🧠 Merken** (markierter Text oder Anfang der Antwort, vor dem Speichern zu prüfen).
- **Einstellungen › Projektgedächtnis**: ändern, anheften 📌, löschen, exportieren (Markdown / JSON), deaktivieren.

Im Unterhaltungsmodus ist das Gedächtnis „allgemein“; im Projektmodus gehört es zum Arbeitsordner. Ist es aktiviert, erhält das Modell die Einträge, die am besten zu Ihrer Frage passen, und die Antwort weist darauf hin („🧠 Gedächtnis … verwendet“). Es wird nie in einem temporären Chat verwendet und lehnt jeden Text ab, der wie ein Schlüssel oder ein Passwort aussieht.

## 3. KI-Modi arbeiten wirklich unterschiedlich

Jeder KI-Modus wählt seine Modelle **und** gibt dem Modell eine Arbeitsmethode: Der Modus Entwicklung schlägt Tests vor und sagt, wie Sie prüfen, der Modus Dokumente schreibt [ZU ERGÄNZEN], statt etwas zu erfinden, der Modus Recherche vergleicht die Quellen mit einem Grad der Sicherheit… Passen Sie diese Methoden unter **Einstellungen › Methoden der KI-Modi** an.

## 4. Fortsetzbares Video 🎬

„Erstelle ein Video mit 4 Szenen über …“: Drehbuch, Bilder, Stimme, Schnitt. Das Projekt wird nach jedem Schritt gespeichert:

- eine fehlgeschlagene Szene hält das Video nicht mehr auf (Titelkarte, mit Hinweis);
- **▶ Video fortsetzen** nach einer Unterbrechung;
- **🎞️ Szenen** unter dem Video: neues Bild für EINE Szene, ein Bild durch Ihr eigenes ersetzen, eine Erzählung umschreiben (🔊 Stimme neu erstellen), Dauer, Untertitel, Übergang (Überblendung, Schwarzblende, harter Schnitt), und danach **🎬 Video neu schneiden**.

Es handelt sich um einen Schnitt aus Bildern mit einer Erzählstimme: Es wird keine Videosequenz von einer KI erzeugt.

## 5. Wiederfinden und verfolgen

- **🔍 In den Chats suchen** (oben in der Liste): Titel und Inhalt der Nachrichten; ein Klick öffnet den Chat an der gefundenen Stelle.
- **Einstellungen › Kontrollzentrum**: Instanzen, letzter Selbsttest, Fähigkeiten, fortsetzbare Aufgaben und Ateliers, unterbrochene Videos, letzte Fehler, Gedächtnis, Suche, Sicherungskopien — auf einen Blick.
