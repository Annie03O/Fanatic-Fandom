Planning a find-and-replace for the track data
gEftersom texten nu är utan punkter och länkar behöver mönstren justeras. Gör det i tre steg, med regex-läget (Alt+R) på.

Steg 1: Ta bort “Written by”-raderna

Sök:

^[ \t]*Written by.*\r?\n
Ersätt med: (tomt)

Raden “Written and Performed by Leona Naess” påverkas inte, eftersom den inte matchar “Written by”.

Steg 2: Gör om “Written and Performed by” till “Performed by”

Sök:

^[ \t]*Written and Performed by
Ersätt med:

Performed by
Nu består allt av par: en titelrad följt av en Performed by-rad.
Blind Asylum
Performed by Orenda Fink
Weight of the World
Performed by Black Rebel Motorcycle Club
Appearances
Performed by Citizens Here & One Broad
Holding Me Up
Performed by Dandy Warhols
Steg 3: Bygg objekten

Sök:

^[ \t]*(.+?)[ \t]*\r?\n[ \t]*Performed by (.+?)[ \t]*$
Ersätt med:

{\n  id: generateId("$1 $2"),\n  title: "$1",\n  artist: "$2"\n},
I ersättningsfältet tolkar VS Code \n som radbrytning när regex är på, och $1/$2 är titel respektive artist.

Resultat:

typescript
{
  id: generateId("Lazy Days Leona Naess"),
  title: "Lazy Days",
  artist: "Leona Naess"
},
{
  id: generateId("Play Some D Brassy"),
  title: "Play Some D",
  artist: "Brassy"
},
...
Tips:

Kör Format Document (Shift+Alt+F) efteråt så får du rätt indrag i din array.
Rader som inte är en titel följd av Performed by, till exempel (Main Title Theme), matchas inte och blir kvar. Ta bort dem först, till exempel med sökningen ^[ \t]*\(.*\)\r?\n.
Om en titel innehåller citattecken (") måste du escapa dem manuellt efteråt.


<!-- Avsnitt -->
Find:
^(\d+)\s+(\d+)\s+.([^\t]+?).\t([^\t]+)\t([^\t]+)\t([^\t]+)\t[^\t]*\t[^\r\n]*\r?\n(?:[ \t]*\r?\n)?([^\r\n]+)(?:\r?\n[ \t]*)*

Replace:
  {
  id: generateId(OC_Title + " " + "$3"),
  seasonNumber: 2,
  episodeNumber: $2,
  episodeTitle: "$3",
  plot: "$7",
  director: "$4",
  writtenBy: "$5",
  releaseDate: "$6",
},

<!-- Recurring -->

Find:
^([A-Z][A-Za-z'. -]*?) as ([A-Z][A-Za-z.]*) ([A-Z][A-Za-z'-]*),?\s*$

Replace:
      {\n        id: generateId("$2 $3"),\n        actor: "$1",\n        firstName: "$2",\n        lastName: "$3"\n      },

<!-- Variabler -->

Find:
^(?:\* )?(?:\[([^\]]+)\]\(.*?\)|([A-Z][A-Za-z'. -]*?)) as ([A-Z][A-Za-z]*)(\.?) ([A-Z][A-Za-z'-]*),.*$

Replace:
    // $3$4\n        export var $3$5_FirstName = "$3$4";\n        export var $3$5_LastName = "$5";\n        export var $3$5_FullName = generateLabel($3$5_FirstName, $3$5_LastName);\n        export var $3$5_ID = generateId($3$5_FullName!);\n