---
title: Waldatlas
order: 1
beschreibung: |-
  Der AG wünschte eine Webplattform inklusive einer Kartenapplikation zur Präsentation einer größeren Anzahl von Kartendaten (später auch statistische Daten) gegenüber einem fachlich interessierten Publikum. Wichtig: Der AG sollte selbst den Bestand an Karten erweitern können, ohne Einbindung des Auftragnehmers. Bevorzugt sollte der Bestand aus Vektor-Karten bestehen, aber auch Rasterkarten. Da es sich um eine größere Anzahl von Karten handelt (30+), musste die Verwaltung komfortabel sein. Die Karten sollten über Deep-Links in IFrames auch auf anderen Websites einbettbar sein.

  Komfort-Features wie Import / Export (GeoJSON), Bild-Export (PNG/PDF \[inkl. Legende\]) und weitere Toolboxfunktionen waren erwünscht. Das Frontend soll auf Responsivität optimiert werden und Anforderungen der Barrierefreiheit (WCAG 2.1) erfüllen.
schwerpunkte: |-
  - Gemeinsame Definition von minimalen / maximalen Features, Priorisierung / Prüfung auf Umsetzbarkeit bzgl. Umsetzungs- / Laufende Kosten (z.B. für Hosting, aber auch Redaktion)
  - Festlegung von Schemata zur Redaktion der Karten
  - Entwurf UI / UX unter Berücksichtigung Vorgaben / CI, Entwürfe: Wireframes (Layout), Mockups und Designs zur Abstimmung mit dem Auftraggeber
  - Web-Development, Auto-Deployment
  - Implementierung eines Staging-Prozesses zum Qualitätsmanagement.
  - Einrichtung eines Verwaltungs-Backends (STRAPI) und API-Development (Erweiterung der Standard-APIs von STRAPI)
  - Automatisierungs-Scripts für Kartendaten
besonderheiten: |-
  Die Besonderheit bei diesem Projekt ist, dass ALLE Karten im Portal komplett vom Auftraggeber erstellt und freigeschalten werden können, inklusive Layer, Feature-PopUps usw. Dazu sollte es zu jeder Karte bzw. auch für den allgemeinen Informationsteil ein möglichst einfaches CMS geben, dass automatisch responsiv ist, da ein hoher mobiler Nutzungsanteil erwartet wurde.

  Vektorkarten werden durch Hochladen eines GeoJSONs ins Portal automatisch in Vektor-Tiles umgewandelt und auf einem Server bereitgestellt. Andere Kartentypen (Rasterdaten) werden manuell mittels eines in einem Workshop erläuterten und gut dokumentierten Prozesses erzeugt und auf den Server transferiert.

  Mittels Mapbox Style Files können nun ein oder mehrere dieser Tile-Layer zu einer Karte zusammengeführt werden, im Style File werden alle notwendigen Angaben gemacht. Solche Style Files können mit externen Tools oder auch manuell erzeugt werden, auch das wird in einem Workshop erarbeitet.
zeitraum: 2023 – 2025 (laufende Erweiterung, Betreuung)
link: https://waldatlas.at/
kunde:
  name: Bundesministerium für Land- und Forstwirtschaft, Klima- und Umweltschutz, Regionen und Wasserwirtschaft (BML)
  url: https://www.bmluk.gv.at/
  logo: /referenzen/BMLUK_Logo_srgb.svg
bilder:
  - /referenzen/waldatlas01.jpg
  - /referenzen/waldatlas02.jpg
  - /referenzen/waldatlas03.jpg
  - /referenzen/waldatlas04.jpg
  - /referenzen/waldatlas05.jpg
  - /referenzen/waldatlas06.jpg
  - /referenzen/waldatlas07.jpg
  - /referenzen/waldatlas08.jpg
  - /referenzen/waldatlas09.jpg
  - /referenzen/waldatlas10.jpg
  - /referenzen/waldatlas11.jpg
  - /referenzen/waldatlas12.jpg
videos:
  - vorschaubild: /referenzen/waldatlas13.jpg
    url: https://www.youtube.com/shorts/Z4Qvr9cekeg
---
