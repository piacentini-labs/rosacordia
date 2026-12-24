# Kostenlose KI ohne Konto: was bereits verbunden ist

Die App kann ohne jedes Abonnement antworten, dank KI-Diensten, die **wirklich kostenlos sind, ohne Konto oder Schlüssel**, und die in jeder Ihrer OmniRoute-Instanzen verbunden sind.

## Was verfügbar ist

| Dienst | Wofür | Grenze (pro Internetadresse dieses PCs) |
|---|---|---|
| **Kilo Gateway** | Chatten (Nemotron 3 Super 120B, automatische Auswahl „kilo-auto/free“) | 200 Anfragen pro Stunde |
| **OVHcloud AI Endpoints** | Chatten (Llama 3.3 70B, gpt-oss-120b, Qwen 3.5 397B, Mistral), **Bilder analysieren** (Qwen2.5-VL), **Bilder** (Stable Diffusion XL), **Transkription** (Whisper) | 2 Anfragen pro Minute und Modell |
| **UncloseAI** | Chatten (ein Qwen-Modell), langsamer | nicht veröffentlicht |

Die Grenzen gelten für den ganzen Computer: Alle Instanzen teilen sie sich. Ist eine Grenze erreicht, wechselt die App automatisch zu einem anderen Modell oder einer anderen Ressource.

## Wo Sie es sehen

- **Einstellungen › OmniRoute › Kostenlose Anbieter ohne Konto**: Status in jeder Instanz, Schaltfläche zum (erneuten) Verbinden.
- **Einstellungen › Kontrollzentrum**: Karte 🆓 (aktive Verbindungen, Auffälligkeiten).
- Unter einer Antwort: „tatsächlicher Anbieter“ zeigt, welcher Dienst geantwortet hat.

## Gut zu wissen

- Diese Dienste erhalten den Text (und die angehängten Bilder) Ihrer Fragen: **Senden Sie nichts Vertrauliches dorthin**. Der temporäre Chat verhindert Spuren auf Ihrem Computer und in OmniRoute, nicht beim Dienst selbst.
- Die Bilder von OVHcloud sind **quadratisch** (1024 × 1024): Für ein Banner oder einen Handyhintergrund wird zuerst eine andere Engine versucht.
- Für mehr Kontingent erstellen Sie selbst kostenlose Konten (Pollinations, NVIDIA, Gemini…): Liste und Vorgehen stehen in `ACTIONS-MANUELLES-FOURNISSEURS.md` (auf Französisch).
