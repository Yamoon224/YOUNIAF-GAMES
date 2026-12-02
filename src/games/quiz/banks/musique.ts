import type { RawQuestion } from '../engine';

// Banque « Musiques et danses d'Afrique » : instruments, genres, artistes majeurs. À faire relire avant le lancement.
// d : 1 = facile, 2 = moyen, 3 = difficile.
export const musiqueBank: RawQuestion[] = [
  // ---------- Faciles ----------
  { d: 1, q: 'Quel instrument à lames de bois, sorte de xylophone, est typique de l’Afrique de l’Ouest ?', a: 'Le balafon', w: ['La kora', 'Le djembé', 'La mbira'] },
  { d: 1, q: 'Quel genre musical ivoirien, né au début des années 2000, a fait danser toute l’Afrique ?', a: 'Le coupé-décalé', w: ['Le mbalax', 'Le highlife', 'Le soukous'] },
  { d: 1, q: 'Quelle musique sénégalaise, rythmée par le sabar, a fait connaître Youssou N’Dour ?', a: 'Le mbalax', w: ['Le soukous', 'La rumba', 'L’afrobeats'] },
  { d: 1, q: 'Quel genre musical venu du Nigeria (Burna Boy, Wizkid, Davido) a conquis le monde ?', a: 'L’afrobeats', w: ['Le coupé-décalé', 'Le makossa', 'Le kuduro'] },
  { d: 1, q: 'Qui est le créateur de l’afrobeat, musique mêlant jazz, funk et rythmes yoruba ?', a: 'Fela Kuti', w: ['Burna Boy', 'Davido', 'King Sunny Adé'] },
  { d: 1, q: 'Quelle chanteuse sud-africaine, interprète de « Pata Pata », était surnommée « Mama Africa » ?', a: 'Miriam Makeba', w: ['Angélique Kidjo', 'Cesária Évora', 'Oumou Sangaré'] },
  { d: 1, q: 'Quelle chanteuse du Cap-Vert était surnommée « la diva aux pieds nus » ?', a: 'Cesária Évora', w: ['Miriam Makeba', 'Angélique Kidjo', 'Rokia Traoré'] },
  { d: 1, q: 'Quelle chanteuse béninoise est connue dans le monde entier (« Agolo », « Batonga ») ?', a: 'Angélique Kidjo', w: ['Cesária Évora', 'Oumou Sangaré', 'Aïcha Koné'] },
  { d: 1, q: 'Quelle musique d’Afrique centrale, née à Kinshasa et Brazzaville, a été inscrite à l’UNESCO ?', a: 'La rumba congolaise', w: ['Le mbalax', 'Le highlife', 'Le zouk'] },
  { d: 1, q: 'Quel genre électronique sud-africain a explosé dans les années 2020 ?', a: 'L’amapiano', w: ['Le raï', 'Le gnawa', 'Le coupé-décalé'] },
  { d: 1, q: 'Quel instrument se joue avec les pouces sur des lamelles de métal fixées sur une caisse ?', a: 'La mbira', w: ['La kora', 'Le balafon', 'Le djembé'] },
  { d: 1, q: 'Le raï est un genre musical né dans quel pays ?', a: 'L’Algérie', w: ['Le Maroc', 'La Tunisie', 'L’Égypte'] },
  { d: 1, q: 'Alpha Blondy, célèbre chanteur de reggae africain, est originaire de quel pays ?', a: 'La Côte d’Ivoire', w: ['Le Mali', 'Le Ghana', 'Le Sénégal'] },

  // ---------- Moyennes ----------
  { d: 2, q: 'Le zaouli, masque et danse inscrits à l’UNESCO, vient de quel peuple ivoirien ?', a: 'Les Gouro', w: ['Les Dogon', 'Les Zoulous', 'Les Massaï'] },
  { d: 2, q: 'Youssou N’Dour est un chanteur de quel pays ?', a: 'Le Sénégal', w: ['Le Mali', 'La Guinée', 'La Gambie'] },
  { d: 2, q: 'Salif Keïta, surnommé « la voix d’or de l’Afrique », est originaire de quel pays ?', a: 'Le Mali', w: ['Le Sénégal', 'Le Burkina Faso', 'La Guinée'] },
  { d: 2, q: 'Manu Dibango, saxophoniste de « Soul Makossa », est originaire de quel pays ?', a: 'Le Cameroun', w: ['Le Gabon', 'Le Congo', 'Le Nigeria'] },
  { d: 2, q: 'Quel genre musical ghanéen, puis nigérian, mêle jazz et rythmes locaux à partir des années 1950 ?', a: 'Le highlife', w: ['Le raï', 'Le mbalax', 'Le gnawa'] },
  { d: 2, q: 'Le kuduro est une musique et une danse énergiques nées dans quel pays ?', a: 'L’Angola', w: ['Le Kenya', 'Le Ghana', 'La Zambie'] },
  { d: 2, q: 'Le ndombolo est un genre musical dansant originaire de quel pays ?', a: 'La RD Congo', w: ['Le Cameroun', 'La Côte d’Ivoire', 'Le Mali'] },
  { d: 2, q: 'Le n’goni est un instrument à cordes de quelle région ?', a: 'L’Afrique de l’Ouest', w: ['L’Afrique australe', 'L’Afrique de l’Est', 'Le Maghreb'] },
  { d: 2, q: 'Dans quel milieu est né le zouglou ivoirien, au début des années 1990 ?', a: 'Chez les étudiants', w: ['Chez les pêcheurs', 'Chez les militaires', 'Chez les footballeurs'] },
  { d: 2, q: 'Quel chanteur algérien est surnommé le « roi du raï » ?', a: 'Khaled', w: ['Rachid Taha', 'Idir', 'Cheikh El Hasnaoui'] },
  { d: 2, q: 'Dans quelle langue chante principalement le groupe Ladysmith Black Mambazo ?', a: 'Le zoulou', w: ['Le xhosa', 'L’afrikaans', 'Le swahili'] },
  { d: 2, q: 'Quel genre sud-africain, mêlant house et rythmes de rue, est né dans les townships dans les années 1990 ?', a: 'Le kwaito', w: ['Le raï', 'Le highlife', 'Le makossa'] },
  { d: 2, q: 'Quel genre marocain de musique spirituelle et rythmée est joué avec des crotales (qraqeb) ?', a: 'Le gnawa', w: ['Le raï', 'Le chaâbi', 'Le highlife'] },
  { d: 2, q: 'Le taarab est une musique raffinée de quelle région ?', a: 'La côte swahilie (Zanzibar)', w: ['Le Maghreb', 'L’Afrique de l’Ouest', 'L’Afrique australe'] },
  { d: 2, q: 'La darbouka est un instrument typique de quelle région ?', a: 'Le Maghreb et le Moyen-Orient', w: ['L’Afrique australe', 'L’Afrique centrale', 'Madagascar'] },
  { d: 2, q: 'Quel instrument à cordes en forme de poire est très répandu en Afrique du Nord ?', a: 'Le oud', w: ['La kora', 'Le balafon', 'La mbira'] },
  { d: 2, q: 'Comment appelle-t-on les gardiens de la tradition orale, musiciens et conteurs, en Afrique de l’Ouest ?', a: 'Les griots', w: ['Les marabouts', 'Les cadis', 'Les forgerons'] },
  { d: 2, q: 'Wizkid, Burna Boy et Davido sont des stars de la musique de quel pays ?', a: 'Le Nigeria', w: ['Le Ghana', 'Le Kenya', 'Le Cameroun'] },

  // ---------- Difficiles ----------
  { d: 3, q: 'Combien de cordes une kora traditionnelle possède-t-elle ?', a: '21', w: ['6', '12', '40'] },
  { d: 3, q: 'Quel musicien congolais, surnommé « le Sorcier de la guitare », a dirigé l’orchestre OK Jazz ?', a: 'Franco', w: ['Papa Wemba', 'Koffi Olomidé', 'Tabu Ley Rochereau'] },
  { d: 3, q: 'Quel artiste ivoirien est le créateur du ziglibithy, mêlant rythmes bété et musique moderne ?', a: 'Ernesto Djédjé', w: ['Alpha Blondy', 'Meiway', 'Tiken Jah Fakoly'] },
  { d: 3, q: 'Le bongo flava est un genre musical de quel pays ?', a: 'La Tanzanie', w: ['Le Nigeria', 'L’Angola', 'Le Mali'] },
  { d: 3, q: 'Quel guitariste malien, héritier d’un « blues » ouest-africain, a collaboré avec Ry Cooder ?', a: 'Ali Farka Touré', w: ['Salif Keïta', 'Habib Koité', 'Toumani Diabaté'] },
  { d: 3, q: 'Quelle chanteuse malienne est la grande voix de la musique wassoulou ?', a: 'Oumou Sangaré', w: ['Rokia Traoré', 'Angélique Kidjo', 'Dobet Gnahoré'] },
  { d: 3, q: 'Quel tambour d’Afrique de l’Ouest, porté sous l’aisselle, est surnommé « tambour parlant » ?', a: 'Le tama', w: ['Le djembé', 'Le balafon', 'La darbouka'] },
  { d: 3, q: 'Comment s’appelait le célèbre club de Fela Kuti à Lagos ?', a: 'The Shrine', w: ['The Cavern', 'Le Plazza', 'Le Ritz'] },
  { d: 3, q: 'Le hiplife, mélange de highlife et de hip-hop, est un genre de quel pays ?', a: 'Le Ghana', w: ['Le Nigeria', 'Le Sénégal', 'La Côte d’Ivoire'] },
  { d: 3, q: 'La kizomba, danse sensuelle très populaire, est née dans quel pays ?', a: 'L’Angola', w: ['Le Mozambique', 'La Guinée', 'Le Gabon'] },
  { d: 3, q: 'Quel musicien éthiopien est considéré comme le père de l’« ethio-jazz » ?', a: 'Mulatu Astatke', w: ['Teddy Afro', 'Tilahun Gessesse', 'Aster Aweke'] },
  { d: 3, q: 'Quel chant polyphonique sud-africain, popularisé par Ladysmith Black Mambazo, est né dans les mines ?', a: 'L’isicathamiya', w: ['Le kwaito', 'Le mbaqanga', 'Le gospel'] },
];
