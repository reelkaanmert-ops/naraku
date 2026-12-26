// Kabus modu (plan §4e): kademe verileri. data.js'ten sonra yüklenir. Bağlantılar: kancalar2.js
// hp: canavar, elit ve boss canı · dmg: hasar · spd: canavar hızı · heal: dalga sonu can dolumu · rush: boss dalgasında kalabalık azalmaz
// gold: altın çarpanı · ilk: kademeyi ilk geçişte elmas
D.KABUS = [null,
  { n: 'Kabus 1', hp: 2.2, dmg: 1.4, spd: 1, heal: .10, rush: 0, gold: 1.25, ilk: 30 },
  { n: 'Kabus 2', hp: 3.5, dmg: 1.7, spd: 1.1, heal: .10, rush: 0, gold: 1.5, ilk: 50 },
  { n: 'Kabus 3', hp: 5, dmg: 2, spd: 1.1, heal: .05, rush: 0, gold: 1.75, ilk: 80 },
  { n: 'Kabus 4', hp: 7, dmg: 2.3, spd: 1.1, heal: .05, rush: 1, gold: 2, ilk: 120 },
  { n: 'Kabus 5', hp: 9.5, dmg: 2.5, spd: 1.15, heal: 0, rush: 1, gold: 2.5, ilk: 200 },
];
