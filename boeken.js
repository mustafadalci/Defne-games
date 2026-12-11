/* Boeken voor "Lezen met Misem" (lezen.html).
 *
 * Elk boek:
 *   id       – korte naam zonder spaties (blijft altijd hetzelfde: de voortgang hangt eraan)
 *   titel    – titel van het boek
 *   schrijver– (mag leeg)
 *   taal     – 'nl' (Nederlands) of 'tr' (Turks): zo spreekt de stem het woord goed uit
 *   kleur    – kleur van de kaft in het spel
 *   ico      – emoji op de kaft als er geen foto is
 *   omslag   – (mag weg) foto van de kaft, bijv. 'boeken/mijn-boek.jpg'
 *   les      – (mag weg) aantal nieuwe woorden per les, standaard 5
 *   woorden  – lijst van [woord, emoji, zin]; emoji en zin mogen leeg ('') zijn.
 *              De zin moet het woord bevatten (dan komt er een "welk woord past?"-oefening).
 */
window.BOEKEN = [
  {
    // Woorden van de kaft en het thema. De zinnen zijn eigen korte zinnen, niet uit het boek.
    id: 'ridder-roa', titel: 'Ridder Roa en de gevaarlijke draak', schrijver: 'Pim Lammers', taal: 'nl',
    kleur: '#E8743B', ico: '🐉', omslag: 'boeken/ridder-roa.jpg',
    woorden: [
      // Les 1: Roa en de draak
      ['ridder', '🤺', 'Roa is een ridder.'],
      ['draak', '🐉', 'De draak is groot en zwart.'],
      ['vuur', '🔥', 'De draak spuwt vuur.'],
      ['berg', '⛰️', 'Roa staat op een hoge berg.'],
      ['zwaard', '🗡️', 'Roa heeft een zwaard.'],
      // Les 2: het land
      ['kasteel', '🏰', 'Ver weg staat een kasteel.'],
      ['bos', '🌲', 'Onder de berg is een groot bos.'],
      ['koning', '🤴', 'De koning woont in het kasteel.'],
      ['paard', '🐴', 'De ridder rijdt op een paard.'],
      ['zon', '☀️', 'De zon is fel en geel.'],
      // Les 3: hoe is de draak?
      ['staart', '', 'De draak heeft een lange staart.'],
      ['vleugel', '', 'De draak heeft een rode vleugel.'],
      ['rook', '💨', 'Er komt rook uit de neus van de draak.'],
      ['gevaarlijk', '⚠️', 'Pas op, de draak is gevaarlijk!'],
      ['bang', '😨', 'Ben jij bang voor de draak?'],
      // Les 4: Roa is dapper
      ['dapper', '🦁', 'Roa is heel dapper.'],
      ['schild', '🛡️', 'De ridder heeft een schild.'],
      ['helm', '🪖', 'Op haar hoofd zit een helm.'],
      ['haar', '', 'Roa heeft veel krullend haar.'],
      ['held', '🦸', 'Roa is een echte held!']
    ]
  },
  {
    id: 'misem-op-pad', titel: 'Misem gaat op pad', schrijver: 'Voorbeeldboek', taal: 'nl',
    kleur: '#E59A3B', ico: '🐾',
    woorden: [
      // Les 1: in de tuin
      ['bal', '⚽', 'Misem speelt met de bal.'],
      ['boom', '🌳', 'De bal rolt onder de boom.'],
      ['zon', '☀️', 'De zon is warm en geel.'],
      ['kat', '🐱', 'Een kat kijkt naar Misem.'],
      ['roos', '🌹', 'In de tuin staat een rode roos.'],
      // Les 2: bij het water
      ['vis', '🐟', 'In de sloot zwemt een vis.'],
      ['boot', '⛵', 'De boot vaart op het water.'],
      ['eend', '🦆', 'De eend zegt kwak kwak.'],
      ['kikker', '🐸', 'Een kikker springt in het water.'],
      ['regen', '🌧️', 'Oei, daar komt de regen!'],
      // Les 3: thuis
      ['huis', '🏠', 'Dit is het huis van Defne.'],
      ['deur', '🚪', 'Defne doet de deur open.'],
      ['bed', '🛏️', 'Misem slaapt in een klein bed.'],
      ['maan', '🌙', 'De maan is rond en wit.'],
      ['ster', '⭐', 'Kijk, een ster in de lucht!'],
      // Les 4: eten
      ['appel', '🍎', 'Defne eet een rode appel.'],
      ['kaas', '🧀', 'Misem ruikt de kaas.'],
      ['melk', '🥛', 'Wil jij een beker melk?'],
      ['ijs', '🍦', 'Het ijs is lekker koud.'],
      ['taart', '🎂', 'Er is taart voor Misem!'],
      // Les 5: woorden zonder plaatje
      ['blij', '😊', 'Misem is heel blij.'],
      ['groot', '', 'De olifant is groot.'],
      ['klein', '', 'Misem is klein en lief.'],
      ['rent', '🏃', 'Defne rent naar huis.'],
      ['samen', '', 'Ze spelen samen in de tuin.']
    ]
  }
];
