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
    // Woorden uit bladzijde 9–23 voor groep 4, in de volgorde van het verhaal, met een korte zin uit het boek.
    id: 'ridder-roa', titel: 'Ridder Roa en de gevaarlijke draak', schrijver: 'Pim Lammers', taal: 'nl',
    kleur: '#E8743B', ico: '🐉', omslag: 'boeken/ridder-roa.jpg',
    woorden: [
      // Les 1: Feest (blz. 9)
      ['prinses', '👸', 'Prinses Roa gaat trouwen.'],
      ['jurk', '👗', 'Ze tilt de jurk op en rent naar buiten.'],
      ['spiegel', '🪞', 'Ze kijkt in de spiegel naar de witte plofjurk.'],
      ['nijlpaard', '🦛', 'Ik lijk wel een nijlpaard dat gaat trouwen!'],
      ['ballonnen', '🎈', 'En ze blazen ballonnen op.'],
      // Les 2: voetballen in de modder (blz. 9–11)
      ['feest', '🎉', 'Dit feest is voor de liefde.'],
      ['voetballen', '⚽', 'Ik ga nu eerst even voetballen!'],
      ['troon', '🪑', 'Koningin Bella, haar moeder, zit op haar troon.'],
      ['modder', '🟤', 'Hij zit onder de modder.'],
      ['pannenkoeken', '🥞', 'Je mag zo veel pannenkoeken eten als je wil.'],
      // Les 3: De ridders zijn op (blz. 10–13)
      ['avontuur', '🧭', 'Prinsessen mogen niet op avontuur.'],
      ['kasteel', '🏰', 'Die moeten thuisblijven in het kasteel.'],
      ['koningin', '👑', 'Koningin Bella kijkt even boos.'],
      ['uitnodiging', '✉️', 'Ik heb alle ridders van het land een uitnodiging gestuurd!'],
      ['haai', '🦈', 'Haar favoriete huisdier is een haai.'],
      // Les 4: prinses Ayla en de draak (blz. 14–16)
      ['muffin', '🧁', 'Ze pakt een muffin en neemt een hap.'],
      ['telefoon', '📱', 'Lakei 121 haalt zijn telefoon uit zijn zak.'],
      ['draak', '🐉', 'In de bergen is ze ontvoerd door een draak.'],
      ['goud', '🪙', 'En hij krijgt heel veel goud!'],
      ['gevaarlijk', '⚠️', 'De draak schijnt heel gevaarlijk te zijn.'],
      // Les 5: De laatste ridder (blz. 16–19)
      ['poortwachter', '💂', 'Die toet is van de poortwachter.'],
      ['ridder', '🤺', 'Er is toch een ridder!'],
      ['helm', '🪖', 'Hij draagt geen helm meer.'],
      ['zwaard', '🗡️', 'De ridder legt zijn zwaard neer.'],
      ['onderbroek', '🩲', 'En in zijn onderbroek loopt de ridder weg.'],
      // Les 6: Het Boek en Een ridder met krullen (blz. 19–23)
      ['bakker', '🥖', 'Ik word bakker.'],
      ['boek', '📖', 'Hij haalt een dik boek tevoorschijn.'],
      ['bad', '🛁', 'Laat snel mijn bad vollopen!'],
      ['krullen', '🌀', 'Een ridder met mooie, zwarte krullen.'],
      ['toren', '🗼', 'De poortwachter zit in zijn toren.']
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
