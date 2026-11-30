---
title: "Chatbot koppelen aan je praktijkagenda in 4 stappen"
slug: chatbot-koppelen-praktijkagenda-dierenarts
date: "2026-11-30"
excerpt: "Realtime afsprakenbeheer als dierenarts: zo koppel je een chatbot in 4 stappen aan je bestaande praktijkagenda, zonder over te stappen op nieuwe software."
image: "/images/blog/chatbot-koppelen-praktijkagenda-dierenarts.jpg"
authorSlug: "tim-van-der-lee"
tags: ["Chatbot", "Agenda", "Receptie"]
cluster: "chatbot"
---

Een chatbot die vragen beantwoordt, haalt al druk van je receptie. Een chatbot die zelf een afspraak inplant, haalt er nog veel meer af. Maar tussen die twee zit één technische stap: de koppeling met je praktijkagenda. Daar haken veel praktijkhouders af, met de vraag of het wel kan met het systeem dat ze nu gebruiken. Het antwoord is meestal ja, zolang je vier keuzes vooraf goed maakt. Realtime afsprakenbeheer als dierenarts betekent dan: de chatbot ziet dezelfde agenda als je assistente, op hetzelfde moment, en schrijft er alleen in wat jij hem toestaat. De chatbot is een laag bovenop je bestaande praktijksoftware en geen vervanging ervan, dus de vier keuzes zijn voor elk systeem dezelfde.

**In het kort:**

- Stap 1: kies welke agenda leidend is. Er is maar één bron van de waarheid, en dat is bijna altijd de agenda in je praktijksoftware.
- Stap 2: bepaal welke afspraaktypes de chatbot zelf mag plaatsen. Begin met twee of drie routinesoorten en laat de rest via een mens lopen.
- Stap 3: blokkeer spoed- en operatieslots, zodat de chatbot ze nooit kan vullen.
- Stap 4: spreek af wat er gebeurt bij een dubbele boeking. Met een korte reservering en een controle vlak voor het bevestigen komt dat zelden voor, maar je wilt weten wie het oplost als het toch gebeurt.

## Wat realtime afsprakenbeheer betekent, en wat niet

Realtime betekent dat de chatbot een vrij tijdstip pas aanbiedt nadat hij het op dat moment in je agenda heeft gecontroleerd. Niet een lijst van vanochtend, niet een kopie die elk uur wordt bijgewerkt. Een baasje dat om 21:40 een plek kiest voor morgen om 08:30, moet erop kunnen rekenen dat die plek er dan nog is.

Hoe dicht je daarbij komt, wordt bepaald door de manier waarop de chatbot aan je agenda vastzit. Grofweg zijn er drie vormen:

| Koppeling | Kan de bot | Geschikt om te boeken |
|---|---|---|
| Directe koppeling | Lezen en schrijven | Ja |
| Gedeelde agenda | Lezen en schrijven | Ja, met afspraken |
| Agenda-feed (iCal) | Alleen lezen | Nee |

Een directe koppeling praat rechtstreeks met de agenda van je praktijksoftware. Een gedeelde agenda, zoals een Google- of Outlook-agenda die met je software wordt gesynchroniseerd, werkt ook, maar dan moet je weten hoe snel die synchronisatie loopt. Een agenda-feed in het [iCalendar-formaat](https://datatracker.ietf.org/doc/html/rfc5545) is handig om beschikbaarheid te tonen, maar kan geen afspraak terugschrijven. Daarmee heb je een chatbot die tijden noemt en het baasje daarna alsnog laat bellen.

Een [ai chatbot voor dierenartsen](/chatbot) die zelf boekt, heeft dus schrijfrechten nodig op één van de eerste twee manieren. Het goede nieuws: je hoeft daarvoor niet te migreren. De chatbot sluit aan op wat er is.

## Stap 1: bepaal welke agenda leidend is

In veel praktijken bestaan er twee of drie agenda's naast elkaar. De agenda in de praktijksoftware, een papieren of digitale operatieplanning, en soms een losse agenda voor de trimsalon of de fysiotherapeut die een dag per week meedraait. Een chatbot kan maar met één bron van de waarheid werken. Denk aan een collega die op dinsdag een vrije middag heeft die alleen in haar eigen telefoon staat: voor de chatbot is ze die middag gewoon beschikbaar.

Kies daarom vooraf welke agenda leidend is. In bijna alle gevallen is dat de agenda in je praktijksoftware, omdat daar ook de patiëntkaart aan hangt. Spreek daarna twee dingen af:

1. **Alles wat vastligt, staat in die ene agenda.** Ook de operatieochtend, de vrije middag van een collega en het overleg op donderdag.
2. **Andere agenda's lezen alleen mee.** Een losse agenda mag beschikbaarheid laten zien, maar de chatbot boekt nooit rechtstreeks in een tweede systeem.

Een voorbeeld: een praktijk met drie dierenartsen plant de operaties op een whiteboard in de behandelkamer en zet ze pas 's middags in de software. Voor een chatbot is die ochtend dan leeg, terwijl er drie ingrepen staan. Zolang dat zo werkt, laat je de chatbot op operatiedagen niet boeken, of je zet de operaties de dag ervoor in de software.

## Stap 2: kies welke afspraaktypes de bot zelf mag plaatsen

Niet elke afspraak is geschikt om door een chatbot te laten plaatsen. De vraag is per afspraaktype: kan een baasje zelf goed inschatten wat het nodig heeft, en weet je de duur van tevoren?

### Wel zelf laten boeken

- **Jaarlijkse vaccinatie.** Vaste duur, het baasje weet waarvoor het komt.
- **Nacontrole na een ingreep.** De datum volgt uit de ingreep, de duur ligt vast.
- **Nagels knippen of chippen.** Kort, voorspelbaar en zonder risico.

Met deze drie begin je. Ze vormen in veel praktijken een flink deel van de afspraken die nu via de telefoon worden ingepland. Geef elk type een vaste duur, bijvoorbeeld 15 minuten voor een vaccinatie en 10 minuten voor een nacontrole, zodat de chatbot nooit een te kort gat vult.

### Liever via een mens

- **Een ziek dier.** De chatbot kan niet inschatten hoe urgent het is en hoeveel tijd het consult vraagt.
- **Een eerste consult bij een nieuw dier.** Daar hoort een kort gesprek bij over de voorgeschiedenis.
- **Alles met narcose.** Daar zitten voorbereiding en nuchter blijven aan vast.

Voor die gevallen laat de chatbot geen tijden zien, maar vraagt hij de gegevens uit en zet hij een terugbelverzoek klaar voor de assistente. Het baasje weet dan dat het die dag wordt teruggebeld, en je assistente begint niet bij nul.

## Stap 3: blokkeer spoed- en operatieslots

De snelste manier om je agenda te laten vastlopen, is een chatbot die een spoedplek vult met een vaccinatie. Daarom blokkeer je plekken die niet voor zelf boeken zijn, voordat de chatbot live gaat. Drie soorten blokken zijn genoeg:

1. **Spoedblokken.** Bijvoorbeeld twee keer 20 minuten per dagdeel die alleen je team kan vullen. Komt er geen spoed, dan geeft de assistente ze een uur van tevoren vrij.
2. **Operatieblokken.** De ochtend of middag waarop geopereerd wordt, volledig dicht voor de chatbot.
3. **Buffers.** Een kwartier na een lang consult of aan het eind van het spreekuur, zodat een uitloop niet de hele middag doorschuift.

In de praktijk ziet een dagdeel er dan bijvoorbeeld zo uit: van 08:30 tot 12:00 spreekuur, met om 09:30 en om 11:00 een spoedblok van 20 minuten en om 11:45 een buffer. De chatbot ziet alleen de plekken daartussen. Zo kan hij vrij boeken zonder dat je team 's ochtends ontdekt dat de ruimte voor een acuut ziek dier al is weggegeven.

Spoed hoort nooit in een geautomatiseerde boeking. Herkent de chatbot woorden als bloeding, benauwd of vergiftiging, dan biedt hij geen tijd aan maar toont hij direct het spoednummer. Hoe je de avond- en weekendkant van spoed organiseert, lees je in [spoedgevallen buiten openingstijden opvangen](/blog/spoedgevallen-dierenarts-avond-weekend).

## Stap 4: regel wat er gebeurt bij een dubbele boeking

![Stap 4: regel wat er gebeurt bij een dubbele boeking](/images/blog/chatbot-koppelen-praktijkagenda-dierenarts-2.jpg)

Een dubbele boeking ontstaat als de chatbot en je assistente in dezelfde minuut dezelfde plek vergeven. Stel dat een baasje om 10:02 in de chat het tijdstip van 14:00 kiest, terwijl de assistente om 10:02 een beller op precies die plek zet. Zonder afspraken staan er dan twee honden tegelijk in de wachtkamer.

### Voorkomen

- **Reserveer kort.** Zodra een baasje een tijd kiest, houdt de chatbot die plek 5 minuten vast. In die tijd kan niemand anders hem boeken.
- **Controleer vlak voor het bevestigen.** De chatbot kijkt nog één keer of de plek vrij is voordat hij de bevestiging stuurt.
- **Schrijf de afspraak meteen weg.** Geen wachtrij die eens per uur wordt verwerkt.

### Oplossen als het toch gebeurt

Leg vast wie het oplost: de assistente, binnen een uur, door het baasje dat het laatst boekte te bellen met twee nieuwe tijden. Laat de chatbot elke boeking in je [crm voor dierenartsen](/crm) vastleggen met het chatgesprek erbij, zodat de assistente ziet wat er is afgesproken en waarom. Een dubbele boeking die snel en persoonlijk wordt rechtgezet, kost je geen klant.

## Testen voordat je live gaat

Zet de chatbot niet op maandagochtend live zonder proef. Een week testen met schaduwboekingen voorkomt de meeste verrassingen. Zo werkt dat:

1. **Dag 1 en 2:** de chatbot boekt in een testagenda die een kopie is van de echte, en de assistente kijkt mee.
2. **Dag 3 en 4:** vergelijk elke schaduwboeking met wat de assistente zelf zou hebben gedaan. Klopt het afspraaktype, de duur en de dierenarts?
3. **Dag 5:** pas de regels aan waar het misging, bijvoorbeeld een buffer die ontbrak of een afspraaktype dat toch een mens nodig heeft.
4. **Week 2:** de chatbot boekt echt, maar alleen voor de drie routinesoorten uit stap 2.

Een concreet voorbeeld van wat zo'n testweek vindt: de chatbot boekt een nacontrole bij de dierenarts die die dag vrij is, omdat de nacontrole niet aan de behandelend dierenarts was gekoppeld. Dat los je op met één regel, en je ontdekt het voordat een baasje voor een dichte deur staat. Pas als die tweede week goed loopt, breid je uit. In de praktijk is dat vaak een kwestie van één of twee afspraaktypes per maand erbij.

## Na de boeking, en je volgende stap

Staat de koppeling, dan begint het werk dat de koppeling oplevert. Een bevestiging, een herinnering een dag van tevoren en een makkelijke manier om te verzetten lopen op [workflow automatisering voor dierenartsen](/automatisering). Hoe zo'n chatbot van eerste vraag tot geboekte afspraak verloopt, en wat dat je receptie oplevert, staat in [van vraag tot geboekte afspraak met een chatbot](/blog/dierenarts-chatbot-van-vraag-tot-afspraak). Die flows werken alleen als de agenda eronder klopt.

Een checklist voor je eerste gesprek over de koppeling:

- Welke praktijksoftware en welke agenda gebruik je nu?
- Welke drie afspraaktypes mag de chatbot als eerste boeken?
- Waar staan je spoed- en operatieblokken?
- Wie lost een dubbele boeking op, en binnen hoeveel tijd?

Werkt je huidige site niet mee, omdat er geen goede plek is voor de chat of omdat hij traag laadt, dan begin je bij de basis. Met een [gratis website voor dierenartsen](/gratis-website) staat de chatbot op een site die erop gebouwd is.

## Veelgestelde vragen

### Werkt dit met elke praktijksoftware?

Niet met elke, maar met veel. De vraag is of je software een koppeling toestaat om afspraken te lezen en te schrijven, of synchroniseert met een gedeelde agenda. Kan geen van beide, dan kan de chatbot wel beschikbaarheid tonen en een terugbelverzoek klaarzetten, maar niet zelf boeken.

### Moet ik overstappen naar een ander systeem?

Nee. De chatbot is een laag bovenop je bestaande agenda. Je patiëntkaarten, je facturatie en je planning blijven waar ze zijn.

### Wat als de koppeling even uitvalt?

Dan stopt de chatbot met tijden aanbieden en zet hij elk verzoek klaar als terugbelverzoek. Het baasje krijgt te horen dat je praktijk contact opneemt. Zo wordt er nooit geboekt op een agenda die de chatbot niet kan zien.

### Kan een baasje via de chatbot ook een afspraak afzeggen?

Ja, als je dat toestaat. Veel praktijken beginnen met alleen boeken en voegen verzetten en afzeggen toe zodra de eerste weken goed lopen. Een vrijgekomen plek komt dan meteen weer beschikbaar in de agenda.
