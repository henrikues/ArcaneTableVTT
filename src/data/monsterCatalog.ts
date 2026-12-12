/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Monster token artwork from https://github.com/IsThisMyRealName/too-many-tokens-dnd
// Monster 5e SRD statistics from https://github.com/BTMorton/dnd-5e-srd/blob/master/json/11%20monsters.json

export interface MonsterCatalogEntry {
  name: string;
  size: number;
  sizeLabel: string;
  creatureType: string;
  hp: number;
  ac: number;
  cr: string;
  color: string;
  srd: boolean;
  variants: string[];
}

const TMT_RAW_BASE = 'https://raw.githubusercontent.com/IsThisMyRealName/too-many-tokens-dnd/main/';

export function getMonsterTokenUrl(relativePath: string): string {
  return (
    TMT_RAW_BASE +
    relativePath
      .split('/')
      .map((seg) => encodeURIComponent(seg))
      .join('/')
  );
}

export const MONSTER_CATALOG: MonsterCatalogEntry[] = [
  {
    "name": "Aarakocra",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 13,
    "ac": 12,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Aarakocra/AarakocraArcticTern (1).webp",
      "Aarakocra/AarakocraBirdOfParadise (7).webp",
      "Aarakocra/AarakocraHoopoe (1).webp",
      "Aarakocra/AarakocraPuffin (1).webp",
      "Aarakocra/AarakocraPuffin (10).webp",
      "Aarakocra/AarakocraToucan (8).webp"
    ]
  },
  {
    "name": "Aboleth",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Aberration",
    "hp": 135,
    "ac": 17,
    "cr": "10",
    "color": "#C084FC",
    "srd": true,
    "variants": [
      "Aboleth/AbolethAberration (1).webp",
      "Aboleth/AbolethAberration (6).webp",
      "Aboleth/AbolethCatifish (4).webp",
      "Aboleth/AbolethEel (2).webp",
      "Aboleth/AbolethPike (2).webp",
      "Aboleth/AbolethPike (7).webp"
    ]
  },
  {
    "name": "Abominable Yeti",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Monstrosity",
    "hp": 137,
    "ac": 15,
    "cr": "9",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Abominable Yeti/AbominableYeti (1).webp",
      "Abominable Yeti/AbominableYeti (4).webp",
      "Abominable Yeti/AbominableYeti (7).webp",
      "Abominable Yeti/AbominableYeti (10).webp",
      "Abominable Yeti/AbominableYeti (13).webp",
      "Abominable Yeti/AbominableYeti (16).webp"
    ]
  },
  {
    "name": "Acolyte",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 9,
    "ac": 10,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Acolyte/AcolyteDarkDragonborn (1).webp",
      "Acolyte/AcolyteDarkHumanMale (5).webp",
      "Acolyte/AcolyteFireHumanFemale (12).webp",
      "Acolyte/AcolyteLightHalfOrcMale (1).webp",
      "Acolyte/AcolyteNatureHalfElfFemale (7).webp",
      "Acolyte/AcolyteWaterElfMale (3).webp"
    ]
  },
  {
    "name": "Air Elemental",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Elemental",
    "hp": 90,
    "ac": 15,
    "cr": "5",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Air Elemental/AirElementalDessert (1).webp",
      "Air Elemental/AirElementalDessert (4).webp",
      "Air Elemental/AirElementalDessert (7).webp",
      "Air Elemental/AirElementalMountains (3).webp",
      "Air Elemental/AirElementalMountains (6).webp",
      "Air Elemental/AirElementalMountains (9).webp"
    ]
  },
  {
    "name": "Allosaurus",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 51,
    "ac": 13,
    "cr": "2",
    "color": "#10B981",
    "srd": false,
    "variants": [
      "Allosaurus/Allosaurus (1).webp",
      "Allosaurus/AllosaurusGrassland (1).webp",
      "Allosaurus/AllosaurusGrassland (3).webp",
      "Allosaurus/AllosaurusGrassland (5).webp",
      "Allosaurus/AllosaurusGrassland (7).webp",
      "Allosaurus/AllosaurusJungle (2).webp"
    ]
  },
  {
    "name": "Animated Armor",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Construct",
    "hp": 33,
    "ac": 18,
    "cr": "1",
    "color": "#94A3B8",
    "srd": true,
    "variants": [
      "Animated Armor/AnimatedArmor (1).webp",
      "Animated Armor/AnimatedArmor (3).webp",
      "Animated Armor/AnimatedArmor (5).webp",
      "Animated Armor/AnimatedArmor (7).webp",
      "Animated Armor/AnimatedArmor (9).webp",
      "Animated Armor/AnimatedArmor (11).webp"
    ]
  },
  {
    "name": "Ankheg",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 39,
    "ac": 14,
    "cr": "2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Ankheg/Ankheg (1).webp",
      "Ankheg/Ankheg (3).webp",
      "Ankheg/Ankheg (5).webp",
      "Ankheg/Ankheg (7).webp",
      "Ankheg/Ankheg (9).webp",
      "Ankheg/Ankheg (11).webp"
    ]
  },
  {
    "name": "Ankylosaurus",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 68,
    "ac": 15,
    "cr": "3",
    "color": "#10B981",
    "srd": false,
    "variants": [
      "Ankylosaurus/Ankylosaurus (1).webp",
      "Ankylosaurus/Ankylosaurus (3).webp",
      "Ankylosaurus/Ankylosaurus (5).webp",
      "Ankylosaurus/Ankylosaurus (7).webp",
      "Ankylosaurus/Ankylosaurus (9).webp",
      "Ankylosaurus/Ankylosaurus (11).webp"
    ]
  },
  {
    "name": "Ape",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 19,
    "ac": 12,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Ape/Ape (1).webp",
      "Ape/Ape (3).webp",
      "Ape/Ape (5).webp",
      "Ape/Ape (7).webp",
      "Ape/Ape (9).webp",
      "Ape/Ape (11).webp"
    ]
  },
  {
    "name": "Assassin",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 78,
    "ac": 15,
    "cr": "8",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Assassin/Assassin (1).webp",
      "Assassin/Assassin (4).webp",
      "Assassin/Assassin (7).webp",
      "Assassin/Assassin (10).webp",
      "Assassin/Assassin (13).webp",
      "Assassin/Assassin (16).webp"
    ]
  },
  {
    "name": "Awakened Shrub",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Plant",
    "hp": 10,
    "ac": 9,
    "cr": "0",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Awakened Shrub/AwakenedShrub (1).webp",
      "Awakened Shrub/AwakenedShrub (4).webp",
      "Awakened Shrub/AwakenedShrub (7).webp",
      "Awakened Shrub/AwakenedShrub (10).webp",
      "Awakened Shrub/AwakenedShrub (13).webp",
      "Awakened Shrub/AwakenedShrub (16).webp"
    ]
  },
  {
    "name": "Awakened Tree",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Plant",
    "hp": 59,
    "ac": 13,
    "cr": "2",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Awakened Tree/AwakenedTree (1).webp",
      "Awakened Tree/AwakenedTree (4).webp",
      "Awakened Tree/AwakenedTree (7).webp",
      "Awakened Tree/AwakenedTree (10).webp",
      "Awakened Tree/AwakenedTree (13).webp",
      "Awakened Tree/AwakenedTree (16).webp"
    ]
  },
  {
    "name": "Axe Beak",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 19,
    "ac": 11,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Axe Beak/AxeBeak (1).webp",
      "Axe Beak/AxeBeak (2).webp",
      "Axe Beak/AxeBeak (3).webp",
      "Axe Beak/AxeBeak (4).webp",
      "Axe Beak/AxeBeak (5).webp",
      "Axe Beak/AxeBeak (6).webp"
    ]
  },
  {
    "name": "Azer",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Elemental",
    "hp": 39,
    "ac": 17,
    "cr": "2",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Azer/Azer (1).webp",
      "Azer/Azer (4).webp",
      "Azer/Azer (7).webp",
      "Azer/Azer (10).webp",
      "Azer/Azer (13).webp",
      "Azer/Azer (16).webp"
    ]
  },
  {
    "name": "Baboon",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Beast",
    "hp": 3,
    "ac": 12,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Baboon/Baboon (1).webp",
      "Baboon/Baboon (4).webp",
      "Baboon/Baboon (7).webp",
      "Baboon/Baboon (10).webp",
      "Baboon/Baboon (13).webp",
      "Baboon/Baboon (16).webp"
    ]
  },
  {
    "name": "Badger",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 3,
    "ac": 10,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Badger/Badger (1).webp",
      "Badger/Badger (4).webp",
      "Badger/Badger (7).webp",
      "Badger/Badger (10).webp",
      "Badger/Badger (13).webp",
      "Badger/Badger (16).webp"
    ]
  },
  {
    "name": "Bandit",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 11,
    "ac": 12,
    "cr": "1/8",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Bandit/BanditDragonbornArcticMelee (1).webp",
      "Bandit/BanditElfArcticMaleMelee (9).webp",
      "Bandit/BanditHalfElfArcticMaleMelee (6).webp",
      "Bandit/BanditHalflingUrbanFemaleMelee (10).webp",
      "Bandit/BanditHumanArcticMaleMelee (12).webp",
      "Bandit/BanditHumanForestMaleRanged (5).webp"
    ]
  },
  {
    "name": "Bandit Captain",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 65,
    "ac": 15,
    "cr": "2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Bandit Captain/BanditCaptainDragonbornArctic (1).webp",
      "Bandit Captain/BanditCaptainElfArcticMale (4).webp",
      "Bandit Captain/BanditCaptainGnomeForestMale (7).webp",
      "Bandit Captain/BanditCaptainHalflingDesertFemale (2).webp",
      "Bandit Captain/BanditCaptainHumanArcticFemale (12).webp",
      "Bandit Captain/BanditCaptainHumanUrbanFemale (2).webp"
    ]
  },
  {
    "name": "Banshee",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 58,
    "ac": 12,
    "cr": "4",
    "color": "#A855F7",
    "srd": false,
    "variants": [
      "Banshee/BansheeCoast (1).webp",
      "Banshee/BansheeCoast (4).webp",
      "Banshee/BansheeForest (3).webp",
      "Banshee/BansheeForest (6).webp",
      "Banshee/BansheeForest (9).webp",
      "Banshee/BansheeForest (12).webp"
    ]
  },
  {
    "name": "Barbed Devil",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 110,
    "ac": 15,
    "cr": "5",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Barbed Devil/BarbedDevil (1).webp",
      "Barbed Devil/BarbedDevil (6).webp",
      "Barbed Devil/BarbedDevil (11).webp",
      "Barbed Devil/BarbedDevil (16).webp",
      "Barbed Devil/BarbedDevil (21).webp",
      "Barbed Devil/BarbedDevil (26).webp"
    ]
  },
  {
    "name": "Barlgura",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Fiend",
    "hp": 68,
    "ac": 15,
    "cr": "5",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Barlgura/Barlgura (1).webp",
      "Barlgura/Barlgura (5).webp",
      "Barlgura/Barlgura (9).webp",
      "Barlgura/Barlgura (13).webp",
      "Barlgura/Barlgura (17).webp",
      "Barlgura/Barlgura (21).webp"
    ]
  },
  {
    "name": "Basilisk",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 52,
    "ac": 15,
    "cr": "3",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Basilisk/Basilisk (1).webp",
      "Basilisk/Basilisk (4).webp",
      "Basilisk/Basilisk (7).webp",
      "Basilisk/Basilisk (10).webp",
      "Basilisk/Basilisk (13).webp",
      "Basilisk/Basilisk (16).webp"
    ]
  },
  {
    "name": "Bat",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 12,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Bat/Bat (1).webp",
      "Bat/Bat (4).webp",
      "Bat/Bat (7).webp",
      "Bat/Bat (10).webp",
      "Bat/Bat (13).webp",
      "Bat/Bat (16).webp"
    ]
  },
  {
    "name": "Bearded Devil",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 52,
    "ac": 13,
    "cr": "3",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Bearded Devil/BeardedDevil (1).webp",
      "Bearded Devil/BeardedDevil (4).webp",
      "Bearded Devil/BeardedDevil (7).webp",
      "Bearded Devil/BeardedDevil (10).webp",
      "Bearded Devil/BeardedDevil (13).webp",
      "Bearded Devil/BeardedDevil (16).webp"
    ]
  },
  {
    "name": "Beholder Zombie",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Undead",
    "hp": 93,
    "ac": 15,
    "cr": "5",
    "color": "#A855F7",
    "srd": false,
    "variants": [
      "Beholder Zombie/BeholderZombie (1).webp",
      "Beholder Zombie/BeholderZombie (4).webp",
      "Beholder Zombie/BeholderZombie (7).webp",
      "Beholder Zombie/BeholderZombie (10).webp",
      "Beholder Zombie/BeholderZombie (13).webp",
      "Beholder Zombie/BeholderZombie (16).webp"
    ]
  },
  {
    "name": "Berserker",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 67,
    "ac": 13,
    "cr": "2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Berserker/BerserkerDragonborn (1).webp",
      "Berserker/BerserkerDwarfMale (1).webp",
      "Berserker/BerserkerHalforcFemale (2).webp",
      "Berserker/BerserkerHumanFemale (2).webp",
      "Berserker/BerserkerHumanMale (5).webp",
      "Berserker/BerserkerHumanMale (15).webp"
    ]
  },
  {
    "name": "Black Bear",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 19,
    "ac": 11,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Black Bear/BlackBearAgressive (1).webp",
      "Black Bear/BlackBearAgressive (4).webp",
      "Black Bear/BlackBearAgressive (7).webp",
      "Black Bear/BlackBearAgressive (10).webp",
      "Black Bear/BlackBearCalm (2).webp",
      "Black Bear/BlackBearCalm (5).webp"
    ]
  },
  {
    "name": "Black Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 33,
    "ac": 17,
    "cr": "2",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Black Dragon Wyrmling/BlackDragonWyrmling (1).webp",
      "Black Dragon Wyrmling/BlackDragonWyrmling (4).webp",
      "Black Dragon Wyrmling/BlackDragonWyrmling (7).webp",
      "Black Dragon Wyrmling/BlackDragonWyrmling (10).webp",
      "Black Dragon Wyrmling/BlackDragonWyrmling (13).webp",
      "Black Dragon Wyrmling/BlackDragonWyrmling (16).webp"
    ]
  },
  {
    "name": "Black Pudding",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Ooze",
    "hp": 85,
    "ac": 7,
    "cr": "4",
    "color": "#84CC16",
    "srd": true,
    "variants": [
      "Black Pudding/BlackPudding (1).webp",
      "Black Pudding/BlackPudding (4).webp",
      "Black Pudding/BlackPudding (7).webp",
      "Black Pudding/BlackPudding (10).webp",
      "Black Pudding/BlackPudding (13).webp",
      "Black Pudding/BlackPudding (16).webp"
    ]
  },
  {
    "name": "Blink Dog",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fey",
    "hp": 22,
    "ac": 13,
    "cr": "1/4",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Blink Dog/BlinkDogRunning (1).webp",
      "Blink Dog/BlinkDogRunning (4).webp",
      "Blink Dog/BlinkDogRunning (7).webp",
      "Blink Dog/BlinkDogRunning (10).webp",
      "Blink Dog/BlinkDogTeleporting (3).webp",
      "Blink Dog/BlinkDogTeleporting (6).webp"
    ]
  },
  {
    "name": "Blood Hawk",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Beast",
    "hp": 7,
    "ac": 12,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Blood Hawk/BloodHawk (1).webp",
      "Blood Hawk/BloodHawk (4).webp",
      "Blood Hawk/BloodHawk (7).webp",
      "Blood Hawk/BloodHawk (10).webp",
      "Blood Hawk/BloodHawk (13).webp",
      "Blood Hawk/BloodHawk (16).webp"
    ]
  },
  {
    "name": "Blue Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 52,
    "ac": 17,
    "cr": "3",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Blue Dragon Wyrmling/BlueDragonWyrmling (1).webp",
      "Blue Dragon Wyrmling/BlueDragonWyrmling (8).webp",
      "Blue Dragon Wyrmling/BlueDragonWyrmling (11).webp",
      "Blue Dragon Wyrmling/BlueDragonWyrmling (14).webp",
      "Blue Dragon Wyrmling/BlueDragonWyrmling (17).webp",
      "Blue Dragon Wyrmling/BlueDragonWyrmling (20).webp"
    ]
  },
  {
    "name": "Blue Slaad",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Aberration",
    "hp": 123,
    "ac": 15,
    "cr": "7",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Blue Slaad/BlueSlaad (1).webp",
      "Blue Slaad/BlueSlaad (4).webp",
      "Blue Slaad/BlueSlaad (7).webp",
      "Blue Slaad/BlueSlaad (10).webp",
      "Blue Slaad/BlueSlaad (13).webp",
      "Blue Slaad/BlueSlaad (16).webp"
    ]
  },
  {
    "name": "Boar",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 11,
    "ac": 11,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Boar/BoarField (1).webp",
      "Boar/BoarField (5).webp",
      "Boar/BoarField (9).webp",
      "Boar/BoarField (13).webp",
      "Boar/BoarForest (2).webp",
      "Boar/BoarForest (6).webp"
    ]
  },
  {
    "name": "Bone Devil",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Fiend",
    "hp": 142,
    "ac": 19,
    "cr": "9",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Bone Devil/BoneDevil (1).webp",
      "Bone Devil/BoneDevil (8).webp",
      "Bone Devil/BoneDevil (15).webp",
      "Bone Devil/BoneDevil (22).webp",
      "Bone Devil/BoneDevil (29).webp",
      "Bone Devil/BoneDevil (36).webp"
    ]
  },
  {
    "name": "Bone Naga",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Undead",
    "hp": 58,
    "ac": 15,
    "cr": "4",
    "color": "#A855F7",
    "srd": false,
    "variants": [
      "Bone Naga/BoneNaga (1).webp",
      "Bone Naga/BoneNaga (5).webp",
      "Bone Naga/BoneNaga (9).webp",
      "Bone Naga/BoneNaga (13).webp",
      "Bone Naga/BoneNaga (17).webp",
      "Bone Naga/BoneNaga (21).webp"
    ]
  },
  {
    "name": "Brass Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 16,
    "ac": 16,
    "cr": "1",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Brass Dragon Wyrmling/BrassDragonWyrmling (1).webp",
      "Brass Dragon Wyrmling/BrassDragonWyrmling (3).webp",
      "Brass Dragon Wyrmling/BrassDragonWyrmling (5).webp",
      "Brass Dragon Wyrmling/BrassDragonWyrmling (7).webp",
      "Brass Dragon Wyrmling/BrassDragonWyrmling (9).webp",
      "Brass Dragon Wyrmling/BrassDragonWyrmling (11).webp"
    ]
  },
  {
    "name": "Bronze Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 32,
    "ac": 17,
    "cr": "2",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Bronze Dragon Wyrmling/BronzeDragonWyrmling (1).webp",
      "Bronze Dragon Wyrmling/BronzeDragonWyrmling (6).webp",
      "Bronze Dragon Wyrmling/BronzeDragonWyrmling (11).webp",
      "Bronze Dragon Wyrmling/BronzeDragonWyrmling (16).webp",
      "Bronze Dragon Wyrmling/BronzeDragonWyrmling (21).webp",
      "Bronze Dragon Wyrmling/BronzeDragonWyrmling (26).webp"
    ]
  },
  {
    "name": "Brown Bear",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 34,
    "ac": 11,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Brown Bear/BrownBearCave (1).webp",
      "Brown Bear/BrownBearForest (1).webp",
      "Brown Bear/BrownBearForest (5).webp",
      "Brown Bear/BrownBearForest (9).webp",
      "Brown Bear/BrownBearNight (4).webp",
      "Brown Bear/BrownBearWinter (2).webp"
    ]
  },
  {
    "name": "Bugbear",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 27,
    "ac": 16,
    "cr": "1",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Bugbear/Bugbear (1).webp",
      "Bugbear/Bugbear (6).webp",
      "Bugbear/Bugbear (11).webp",
      "Bugbear/Bugbear (16).webp",
      "Bugbear/Bugbear (21).webp",
      "Bugbear/Bugbear (26).webp"
    ]
  },
  {
    "name": "Bugbear Chief",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 65,
    "ac": 17,
    "cr": "3",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Bugbear Chief/BugbearChief (1).webp",
      "Bugbear Chief/BugbearChief (3).webp",
      "Bugbear Chief/BugbearChief (5).webp",
      "Bugbear Chief/BugbearChief (7).webp",
      "Bugbear Chief/BugbearChief (9).webp",
      "Bugbear Chief/BugbearChief (11).webp"
    ]
  },
  {
    "name": "Bulette",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 94,
    "ac": 17,
    "cr": "5",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Bulette/Bulette (1).webp",
      "Bulette/Bulette (3).webp",
      "Bulette/Bulette (5).webp",
      "Bulette/Bulette (7).webp",
      "Bulette/Bulette (9).webp",
      "Bulette/Bulette (11).webp"
    ]
  },
  {
    "name": "Bullywug",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 11,
    "ac": 15,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Bullywug/Bullywug (1).webp",
      "Bullywug/Bullywug (7).webp",
      "Bullywug/Bullywug (13).webp",
      "Bullywug/Bullywug (19).webp",
      "Bullywug/Bullywug (25).webp",
      "Bullywug/Bullywug (31).webp"
    ]
  },
  {
    "name": "Cambion",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 82,
    "ac": 19,
    "cr": "5",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Cambion/CambionTempleFemaleDevil (1).webp",
      "Cambion/CambionTempleFemaleGrazzt (2).webp",
      "Cambion/CambionTempleMaleDevil (4).webp",
      "Cambion/CambionTempleMaleGrazzt (9).webp",
      "Cambion/CambionThroneFemaleDevil (7).webp",
      "Cambion/CambionUrbanFemaleDevil (5).webp"
    ]
  },
  {
    "name": "Camel",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 15,
    "ac": 9,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Camel/CamelTamed (1).webp",
      "Camel/CamelTamed (5).webp",
      "Camel/CamelTamed (9).webp",
      "Camel/CamelTamed (13).webp",
      "Camel/CamelTamed (17).webp",
      "Camel/CamelTamed (21).webp"
    ]
  },
  {
    "name": "Carrion Crawler",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 51,
    "ac": 13,
    "cr": "2",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Carrion Crawler/CarrionCrawler (1).webp",
      "Carrion Crawler/CarrionCrawler (8).webp",
      "Carrion Crawler/CarrionCrawler (15).webp",
      "Carrion Crawler/CarrionCrawler (22).webp",
      "Carrion Crawler/CarrionCrawler (29).webp",
      "Carrion Crawler/CarrionCrawler (36).webp"
    ]
  },
  {
    "name": "Cat",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 2,
    "ac": 12,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Cat/CatDesert (1).webp",
      "Cat/CatDesert (5).webp",
      "Cat/CatForest (3).webp",
      "Cat/CatForest (7).webp",
      "Cat/CatUrban (2).webp",
      "Cat/CatUrban (6).webp"
    ]
  },
  {
    "name": "Cave Bear",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 42,
    "ac": 12,
    "cr": "2",
    "color": "#10B981",
    "srd": false,
    "variants": [
      "Cave Bear/CaveBear (1).webp",
      "Cave Bear/CaveBear (4).webp",
      "Cave Bear/CaveBear (7).webp",
      "Cave Bear/CaveBear (10).webp",
      "Cave Bear/CaveBear (13).webp",
      "Cave Bear/CaveBear (16).webp"
    ]
  },
  {
    "name": "Centaur",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 45,
    "ac": 12,
    "cr": "2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Centaur/CentaurFemaleMelee (1).webp",
      "Centaur/CentaurFemaleMelee (7).webp",
      "Centaur/CentaurFemaleRanged (4).webp",
      "Centaur/CentaurFemaleRanged (10).webp",
      "Centaur/CentaurMaleMelee (4).webp",
      "Centaur/CentaurMaleMelee (10).webp"
    ]
  },
  {
    "name": "Chain Devil",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 85,
    "ac": 16,
    "cr": "8",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Chain Devil/ChainDevil (1).webp",
      "Chain Devil/ChainDevil (4).webp",
      "Chain Devil/ChainDevil (7).webp",
      "Chain Devil/ChainDevil (10).webp",
      "Chain Devil/ChainDevil (13).webp",
      "Chain Devil/ChainDevil (16).webp"
    ]
  },
  {
    "name": "Chasme",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Fiend",
    "hp": 84,
    "ac": 15,
    "cr": "6",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Chasme/Chasme (1).webp",
      "Chasme/Chasme (6).webp",
      "Chasme/Chasme (11).webp",
      "Chasme/Chasme (16).webp",
      "Chasme/Chasme (21).webp",
      "Chasme/Chasme (26).webp"
    ]
  },
  {
    "name": "Chimera",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 114,
    "ac": 14,
    "cr": "6",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Chimera/Chimera (1).webp",
      "Chimera/Chimera (3).webp",
      "Chimera/Chimera (5).webp",
      "Chimera/Chimera (7).webp",
      "Chimera/Chimera (9).webp",
      "Chimera/Chimera (11).webp"
    ]
  },
  {
    "name": "Chuul",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Aberration",
    "hp": 93,
    "ac": 16,
    "cr": "4",
    "color": "#C084FC",
    "srd": true,
    "variants": [
      "Chuul/Chuul (1).webp",
      "Chuul/Chuul (5).webp",
      "Chuul/Chuul (9).webp",
      "Chuul/Chuul (13).webp",
      "Chuul/Chuul (17).webp",
      "Chuul/Chuul (21).webp"
    ]
  },
  {
    "name": "Clay Golem",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Construct",
    "hp": 133,
    "ac": 14,
    "cr": "9",
    "color": "#94A3B8",
    "srd": true,
    "variants": [
      "Clay Golem/ClayGolem (1).webp",
      "Clay Golem/ClayGolem (4).webp",
      "Clay Golem/ClayGolem (7).webp",
      "Clay Golem/ClayGolem (10).webp",
      "Clay Golem/ClayGolem (13).webp",
      "Clay Golem/ClayGolem (16).webp"
    ]
  },
  {
    "name": "Cloaker",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Aberration",
    "hp": 78,
    "ac": 14,
    "cr": "8",
    "color": "#C084FC",
    "srd": true,
    "variants": [
      "Cloaker/Cloaker (1).webp",
      "Cloaker/Cloaker (4).webp",
      "Cloaker/Cloaker (7).webp",
      "Cloaker/Cloaker (10).webp",
      "Cloaker/Cloaker (13).webp",
      "Cloaker/Cloaker (16).webp"
    ]
  },
  {
    "name": "Cloud Giant",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Giant",
    "hp": 200,
    "ac": 14,
    "cr": "9",
    "color": "#FB923C",
    "srd": true,
    "variants": [
      "Cloud Giant/CloudGiantFemale (1).webp",
      "Cloud Giant/CloudGiantFemale (4).webp",
      "Cloud Giant/CloudGiantFemale (7).webp",
      "Cloud Giant/CloudGiantMale (2).webp",
      "Cloud Giant/CloudGiantMale (5).webp",
      "Cloud Giant/CloudGiantMale (8).webp"
    ]
  },
  {
    "name": "Cockatrice",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Monstrosity",
    "hp": 27,
    "ac": 11,
    "cr": "1/2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Cockatrice/Cockatrice (1).webp",
      "Cockatrice/Cockatrice (4).webp",
      "Cockatrice/Cockatrice (7).webp",
      "Cockatrice/Cockatrice (10).webp",
      "Cockatrice/Cockatrice (13).webp",
      "Cockatrice/Cockatrice (16).webp"
    ]
  },
  {
    "name": "Commoner",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 4,
    "ac": 10,
    "cr": "0",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Commoner/CommonerDragonbornArctic (1).webp",
      "Commoner/CommonerElfArcticFemale (5).webp",
      "Commoner/CommonerHalfElfArcticMale (5).webp",
      "Commoner/CommonerHalflingTavernMale (1).webp",
      "Commoner/CommonerHumanArcticMale (9).webp",
      "Commoner/CommonerHumanUrbanFemale (2).webp"
    ]
  },
  {
    "name": "Constrictor Snake",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 13,
    "ac": 12,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Constrictor Snake/ConstrictorSnakeDesert (1).webp",
      "Constrictor Snake/ConstrictorSnakeDesert (6).webp",
      "Constrictor Snake/ConstrictorSnakeForest (3).webp",
      "Constrictor Snake/ConstrictorSnakeForest (8).webp",
      "Constrictor Snake/ConstrictorSnakeSwamp (5).webp",
      "Constrictor Snake/ConstrictorSnakeUnderwater (2).webp"
    ]
  },
  {
    "name": "Copper Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 22,
    "ac": 16,
    "cr": "1",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Copper Dragon Wyrmling/CopperDragonWyrmling (1).webp",
      "Copper Dragon Wyrmling/CopperDragonWyrmling (4).webp",
      "Copper Dragon Wyrmling/CopperDragonWyrmling (7).webp",
      "Copper Dragon Wyrmling/CopperDragonWyrmling (10).webp",
      "Copper Dragon Wyrmling/CopperDragonWyrmling (13).webp",
      "Copper Dragon Wyrmling/CopperDragonWyrmling (16).webp"
    ]
  },
  {
    "name": "Couatl",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Celestial",
    "hp": 97,
    "ac": 19,
    "cr": "4",
    "color": "#FACC15",
    "srd": true,
    "variants": [
      "Couatl/CouatlDesert (1).webp",
      "Couatl/CouatlDesert (4).webp",
      "Couatl/CouatlDesert (7).webp",
      "Couatl/CouatlJungle (2).webp",
      "Couatl/CouatlJungle (5).webp",
      "Couatl/CouatlJungle (8).webp"
    ]
  },
  {
    "name": "Crab",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 2,
    "ac": 11,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Crab/CrabCoast (1).webp",
      "Crab/CrabCoast (5).webp",
      "Crab/CrabCoast (9).webp",
      "Crab/CrabCoast (13).webp",
      "Crab/CrabCoast (17).webp",
      "Crab/CrabUnderwater (2).webp"
    ]
  },
  {
    "name": "Crawling Claw",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Undead",
    "hp": 2,
    "ac": 12,
    "cr": "0",
    "color": "#A855F7",
    "srd": false,
    "variants": [
      "Crawling Claw/CrawlingClawRug (1).webp",
      "Crawling Claw/CrawlingClawRug (4).webp",
      "Crawling Claw/CrawlingClawRug (7).webp",
      "Crawling Claw/CrawlingClawStone (2).webp",
      "Crawling Claw/CrawlingClawStone (5).webp",
      "Crawling Claw/CrawlingClawStone (8).webp"
    ]
  },
  {
    "name": "Crocodile",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 19,
    "ac": 12,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Crocodile/CrocodileSewers (1).webp",
      "Crocodile/CrocodileSewers (5).webp",
      "Crocodile/CrocodileSewers (9).webp",
      "Crocodile/CrocodileSewers (13).webp",
      "Crocodile/CrocodileSwamp (4).webp",
      "Crocodile/CrocodileSwamp (8).webp"
    ]
  },
  {
    "name": "Cult Fanatic",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 33,
    "ac": 13,
    "cr": "2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Cult Fanatic/CultFanaticForest (1).webp",
      "Cult Fanatic/CultFanaticForest (6).webp",
      "Cult Fanatic/CultFanaticTemple (1).webp",
      "Cult Fanatic/CultFanaticTemple (6).webp",
      "Cult Fanatic/CultFanaticTemple (11).webp",
      "Cult Fanatic/CultFanaticTemple (16).webp"
    ]
  },
  {
    "name": "Cultist",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 9,
    "ac": 12,
    "cr": "1/8",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Cultist/CultistForest (1).webp",
      "Cultist/CultistForest (7).webp",
      "Cultist/CultistUrban (1).webp",
      "Cultist/CultistUrban (7).webp",
      "Cultist/CultistUrban (13).webp",
      "Cultist/CultistUrban (19).webp"
    ]
  },
  {
    "name": "Cyclops",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Giant",
    "hp": 138,
    "ac": 14,
    "cr": "6",
    "color": "#FB923C",
    "srd": false,
    "variants": [
      "Cyclops/CyclopsFemaleDesert (1).webp",
      "Cyclops/CyclopsFemaleDesert (7).webp",
      "Cyclops/CyclopsFemaleMountains (6).webp",
      "Cyclops/CyclopsFemaleMountains (12).webp",
      "Cyclops/CyclopsMaleCostal (1).webp",
      "Cyclops/CyclopsMaleDesert (4).webp"
    ]
  },
  {
    "name": "Darkmantle",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Monstrosity",
    "hp": 22,
    "ac": 11,
    "cr": "1/2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Darkmantle/DarkMantleDark (1).webp",
      "Darkmantle/DarkMantleDark (4).webp",
      "Darkmantle/DarkMantleFlesh (3).webp",
      "Darkmantle/DarkMantleFlesh (6).webp",
      "Darkmantle/DarkMantleFlesh (9).webp",
      "Darkmantle/DarkMantleFlesh (12).webp"
    ]
  },
  {
    "name": "Death Dog",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 39,
    "ac": 12,
    "cr": "1",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Death Dog/DeathDog (1).webp",
      "Death Dog/DeathDog (5).webp",
      "Death Dog/DeathDog (9).webp",
      "Death Dog/DeathDog (13).webp",
      "Death Dog/DeathDog (17).webp",
      "Death Dog/DeathDog (21).webp"
    ]
  },
  {
    "name": "Death Slaad",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Aberration",
    "hp": 170,
    "ac": 18,
    "cr": "10",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Death Slaad/DeathSlaad (1).webp",
      "Death Slaad/DeathSlaad (4).webp",
      "Death Slaad/DeathSlaad (7).webp",
      "Death Slaad/DeathSlaad (10).webp",
      "Death Slaad/DeathSlaad (13).webp",
      "Death Slaad/DeathSlaad (16).webp"
    ]
  },
  {
    "name": "Deep Gnome",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Humanoid",
    "hp": 16,
    "ac": 15,
    "cr": "1/2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Deep Gnome/DeepGnomeFemale (1).webp",
      "Deep Gnome/DeepGnomeFemale (5).webp",
      "Deep Gnome/DeepGnomeFemale (9).webp",
      "Deep Gnome/DeepGnomeFemale (13).webp",
      "Deep Gnome/DeepGnomeMale (2).webp",
      "Deep Gnome/DeepGnomeMale (6).webp"
    ]
  },
  {
    "name": "Deer",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 4,
    "ac": 13,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Deer/Deer (1).webp",
      "Deer/Deer (7).webp",
      "Deer/Deer (13).webp",
      "Deer/Deer (20).webp",
      "Deer/DeerDoe (3).webp",
      "Deer/DeerDoe (9).webp"
    ]
  },
  {
    "name": "Deva",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Celestial",
    "hp": 136,
    "ac": 17,
    "cr": "10",
    "color": "#FACC15",
    "srd": true,
    "variants": [
      "Deva/DevaFemale (1).webp",
      "Deva/DevaFemale (6).webp",
      "Deva/DevaFemale (11).webp",
      "Deva/DevaFemale (16).webp",
      "Deva/DevaMale (5).webp",
      "Deva/DevaMale (10).webp"
    ]
  },
  {
    "name": "Dire Wolf",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 37,
    "ac": 14,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Dire Wolf/DireWolfSummer (1).webp",
      "Dire Wolf/DireWolfSummer (6).webp",
      "Dire Wolf/DireWolfSummer (11).webp",
      "Dire Wolf/DireWolfSummer (16).webp",
      "Dire Wolf/DireWolfWinter (5).webp",
      "Dire Wolf/DireWolfWinter (10).webp"
    ]
  },
  {
    "name": "Displacer Beast",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 85,
    "ac": 13,
    "cr": "3",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Displacer Beast/DisplacerBeast (1).webp",
      "Displacer Beast/DisplacerBeast (2).webp",
      "Displacer Beast/DisplacerBeast (3).webp",
      "Displacer Beast/DisplacerBeast (4).webp",
      "Displacer Beast/DisplacerBeast (5).webp",
      "Displacer Beast/DisplacerBeast (6).webp"
    ]
  },
  {
    "name": "Doppelganger",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 52,
    "ac": 14,
    "cr": "3",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Doppelganger/Doppelganger (1).webp",
      "Doppelganger/Doppelganger (4).webp",
      "Doppelganger/Doppelganger (7).webp",
      "Doppelganger/Doppelganger (10).webp",
      "Doppelganger/Doppelganger (13).webp",
      "Doppelganger/Doppelganger (16).webp"
    ]
  },
  {
    "name": "Draft Horse",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 19,
    "ac": 10,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Draft Horse/DraftHorseSummer (1).webp",
      "Draft Horse/DraftHorseSummer (5).webp",
      "Draft Horse/DraftHorseSummer (9).webp",
      "Draft Horse/DraftHorseSummer (13).webp",
      "Draft Horse/DraftHorseWinter (3).webp",
      "Draft Horse/DraftHorseWinter (7).webp"
    ]
  },
  {
    "name": "Dretch",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Fiend",
    "hp": 18,
    "ac": 11,
    "cr": "1/4",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Dretch/Dretch (1).webp",
      "Dretch/Dretch (6).webp",
      "Dretch/Dretch (11).webp",
      "Dretch/Dretch (16).webp",
      "Dretch/Dretch (21).webp",
      "Dretch/Dretch (26).webp"
    ]
  },
  {
    "name": "Drider",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 123,
    "ac": 19,
    "cr": "6",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Drider/Drider (1).webp",
      "Drider/Drider (4).webp",
      "Drider/Drider (7).webp",
      "Drider/Drider (10).webp",
      "Drider/Drider (13).webp",
      "Drider/Drider (16).webp"
    ]
  },
  {
    "name": "Drow",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 13,
    "ac": 15,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Drow/DrowFemaleMelee (1).webp",
      "Drow/DrowFemaleMelee (6).webp",
      "Drow/DrowFemaleMelee (11).webp",
      "Drow/DrowMaleMelee (1).webp",
      "Drow/DrowMaleMelee (6).webp",
      "Drow/DrowMaleRanged (1).webp"
    ]
  },
  {
    "name": "Drow Elite Warrior",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 71,
    "ac": 18,
    "cr": "5",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Drow Elite Warrior/DrowEliteWarriorFemaleMelee (1).webp",
      "Drow Elite Warrior/DrowEliteWarriorFemaleMelee (5).webp",
      "Drow Elite Warrior/DrowEliteWarriorFemaleMelee (9).webp",
      "Drow Elite Warrior/DrowEliteWarriorFemaleRanged (3).webp",
      "Drow Elite Warrior/DrowEliteWarriorMaleMelee (4).webp",
      "Drow Elite Warrior/DrowEliteWarriorMaleMelee (8).webp"
    ]
  },
  {
    "name": "Drow Mage",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 45,
    "ac": 12,
    "cr": "7",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Drow Mage/DrowMageFemale (1).webp",
      "Drow Mage/DrowMageFemale (4).webp",
      "Drow Mage/DrowMageFemale (7).webp",
      "Drow Mage/DrowMageFemale (10).webp",
      "Drow Mage/DrowMageFemale (13).webp",
      "Drow Mage/DrowMageMale (3).webp"
    ]
  },
  {
    "name": "Drow Priestess of Lolth",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 71,
    "ac": 16,
    "cr": "8",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Drow Priestess of Lolth/DrowPriestessOfLolth (1).webp",
      "Drow Priestess of Lolth/DrowPriestessOfLolth (5).webp",
      "Drow Priestess of Lolth/DrowPriestessOfLolth (9).webp",
      "Drow Priestess of Lolth/DrowPriestessOfLolth (13).webp",
      "Drow Priestess of Lolth/DrowPriestessOfLolth (17).webp",
      "Drow Priestess of Lolth/DrowPriestessOfLolth (21).webp"
    ]
  },
  {
    "name": "Druid",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 27,
    "ac": 11,
    "cr": "2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Druid/DruidDwarfMale (1).webp",
      "Druid/DruidElfFemale (4).webp",
      "Druid/DruidGnomeFemale (1).webp",
      "Druid/DruidGnomeFemale (7).webp",
      "Druid/DruidHalflingFemale (3).webp",
      "Druid/DruidHumanMale (1).webp"
    ]
  },
  {
    "name": "Dryad",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fey",
    "hp": 22,
    "ac": 11,
    "cr": "1",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Dryad/Dryad (1).webp",
      "Dryad/Dryad (4).webp",
      "Dryad/Dryad (7).webp",
      "Dryad/Dryad (10).webp",
      "Dryad/Dryad (13).webp",
      "Dryad/Dryad (16).webp"
    ]
  },
  {
    "name": "Duergar",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 26,
    "ac": 16,
    "cr": "1",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Duergar/DuergarFemale (1).webp",
      "Duergar/DuergarFemale (6).webp",
      "Duergar/DuergarMale (1).webp",
      "Duergar/DuergarMale (6).webp",
      "Duergar/DuergarMale (11).webp",
      "Duergar/DuergarMale (16).webp"
    ]
  },
  {
    "name": "Duodrone",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Construct",
    "hp": 11,
    "ac": 15,
    "cr": "1/4",
    "color": "#94A3B8",
    "srd": false,
    "variants": [
      "Duodrone/Duodrone (1).webp",
      "Duodrone/Duodrone (6).webp",
      "Duodrone/Duodrone (11).webp",
      "Duodrone/Duodrone (16).webp",
      "Duodrone/Duodrone (21).webp",
      "Duodrone/Duodrone (26).webp"
    ]
  },
  {
    "name": "Dust Mephit",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Elemental",
    "hp": 17,
    "ac": 12,
    "cr": "1/2",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Dust Mephit/DustMephit (1).webp",
      "Dust Mephit/DustMephit (5).webp",
      "Dust Mephit/DustMephit (9).webp",
      "Dust Mephit/DustMephit (13).webp",
      "Dust Mephit/DustMephit (17).webp",
      "Dust Mephit/DustMephit (21).webp"
    ]
  },
  {
    "name": "Eagle",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Beast",
    "hp": 3,
    "ac": 12,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Eagle/EagleCoast (1).webp",
      "Eagle/EagleCoast (5).webp",
      "Eagle/EagleGrassland (1).webp",
      "Eagle/EagleGrassland (5).webp",
      "Eagle/EagleHills (1).webp",
      "Eagle/EagleMountains (1).webp"
    ]
  },
  {
    "name": "Earth Elemental",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Elemental",
    "hp": 126,
    "ac": 17,
    "cr": "5",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Earth Elemental/EarthElemental (1).webp",
      "Earth Elemental/EarthElemental (4).webp",
      "Earth Elemental/EarthElemental (7).webp",
      "Earth Elemental/EarthElemental (10).webp",
      "Earth Elemental/EarthElemental (13).webp",
      "Earth Elemental/EarthElemental (16).webp"
    ]
  },
  {
    "name": "Elephant",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 76,
    "ac": 12,
    "cr": "4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Elephant/ElephantGrassland (1).webp",
      "Elephant/ElephantGrassland (5).webp",
      "Elephant/ElephantGrassland (9).webp",
      "Elephant/ElephantGrassland (13).webp",
      "Elephant/ElephantGrassland (17).webp",
      "Elephant/ElephantUrban (1).webp"
    ]
  },
  {
    "name": "Elk",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 13,
    "ac": 10,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Elk/ElkForest (1).webp",
      "Elk/ElkForest (4).webp",
      "Elk/ElkForest (7).webp",
      "Elk/ElkForest (10).webp",
      "Elk/ElkWinter (1).webp",
      "Elk/ElkWinter (4).webp"
    ]
  },
  {
    "name": "Ettercap",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 44,
    "ac": 13,
    "cr": "2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Ettercap/Ettercap (1).webp",
      "Ettercap/Ettercap (4).webp",
      "Ettercap/Ettercap (7).webp",
      "Ettercap/Ettercap (10).webp",
      "Ettercap/Ettercap (13).webp",
      "Ettercap/Ettercap (16).webp"
    ]
  },
  {
    "name": "Ettin",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Giant",
    "hp": 85,
    "ac": 12,
    "cr": "4",
    "color": "#FB923C",
    "srd": true,
    "variants": [
      "Ettin/EttinFemale (1).webp",
      "Ettin/EttinFemaleNSFW (2).webp",
      "Ettin/EttinFemaleNSFW (5).webp",
      "Ettin/EttinMale (2).webp",
      "Ettin/EttinMale (5).webp",
      "Ettin/EttinMale (8).webp"
    ]
  },
  {
    "name": "Faerie Dragon",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Dragon",
    "hp": 14,
    "ac": 15,
    "cr": "1",
    "color": "#EF4444",
    "srd": false,
    "variants": [
      "Faerie Dragon/FaerieDragonBlue (1).webp",
      "Faerie Dragon/FaerieDragonGreen (2).webp",
      "Faerie Dragon/FaerieDragonIndigo (3).webp",
      "Faerie Dragon/FaerieDragonOrange (4).webp",
      "Faerie Dragon/FaerieDragonRed (5).webp",
      "Faerie Dragon/FaerieDragonViolet (6).webp"
    ]
  },
  {
    "name": "Fire Elemental",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Elemental",
    "hp": 102,
    "ac": 13,
    "cr": "5",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Fire Elemental/FireElemental (1).webp",
      "Fire Elemental/FireElemental (4).webp",
      "Fire Elemental/FireElemental (7).webp",
      "Fire Elemental/FireElemental (10).webp",
      "Fire Elemental/FireElemental (13).webp",
      "Fire Elemental/FireElemental (16).webp"
    ]
  },
  {
    "name": "Fire Giant",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Giant",
    "hp": 162,
    "ac": 18,
    "cr": "9",
    "color": "#FB923C",
    "srd": true,
    "variants": [
      "Fire Giant/FireGiantFemale (1).webp",
      "Fire Giant/FireGiantFemale (7).webp",
      "Fire Giant/FireGiantFemale (13).webp",
      "Fire Giant/FireGiantFemale (19).webp",
      "Fire Giant/FireGiantMale (5).webp",
      "Fire Giant/FireGiantMale (11).webp"
    ]
  },
  {
    "name": "Fire Snake",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Elemental",
    "hp": 22,
    "ac": 14,
    "cr": "1",
    "color": "#38BDF8",
    "srd": false,
    "variants": [
      "Fire Snake/FireSnake (1).webp",
      "Fire Snake/FireSnake (4).webp",
      "Fire Snake/FireSnake (7).webp",
      "Fire Snake/FireSnake (10).webp",
      "Fire Snake/FireSnake (13).webp",
      "Fire Snake/FireSnake (16).webp"
    ]
  },
  {
    "name": "Flameskull",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Undead",
    "hp": 40,
    "ac": 13,
    "cr": "4",
    "color": "#A855F7",
    "srd": false,
    "variants": [
      "Flameskull/Flameskull (1).webp",
      "Flameskull/Flameskull (5).webp",
      "Flameskull/Flameskull (9).webp",
      "Flameskull/Flameskull (13).webp",
      "Flameskull/Flameskull (17).webp",
      "Flameskull/Flameskull (21).webp"
    ]
  },
  {
    "name": "Flesh Golem",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Construct",
    "hp": 93,
    "ac": 9,
    "cr": "5",
    "color": "#94A3B8",
    "srd": true,
    "variants": [
      "Flesh Golem/FleshGolem (1).webp",
      "Flesh Golem/FleshGolem (6).webp",
      "Flesh Golem/FleshGolem (11).webp",
      "Flesh Golem/FleshGolem (16).webp",
      "Flesh Golem/FleshGolem (21).webp",
      "Flesh Golem/FleshGolem (26).webp"
    ]
  },
  {
    "name": "Flumph",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Aberration",
    "hp": 7,
    "ac": 12,
    "cr": "1/8",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Flumph/Flumph (1).webp",
      "Flumph/Flumph (3).webp",
      "Flumph/Flumph (5).webp",
      "Flumph/Flumph (7).webp",
      "Flumph/Flumph (9).webp",
      "Flumph/Flumph (11).webp"
    ]
  },
  {
    "name": "Flying Snake",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 5,
    "ac": 14,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Flying Snake/FlyingSnake (1).webp",
      "Flying Snake/FlyingSnake (4).webp",
      "Flying Snake/FlyingSnake (7).webp",
      "Flying Snake/FlyingSnake (10).webp",
      "Flying Snake/FlyingSnake (13).webp",
      "Flying Snake/FlyingSnake (16).webp"
    ]
  },
  {
    "name": "Flying Sword",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Construct",
    "hp": 17,
    "ac": 17,
    "cr": "1/4",
    "color": "#94A3B8",
    "srd": true,
    "variants": [
      "Flying Sword/FlyingSwordMace (1).webp",
      "Flying Sword/FlyingSwordMace (4).webp",
      "Flying Sword/FlyingSwordMace (7).webp",
      "Flying Sword/FlyingSwordMace (10).webp",
      "Flying Sword/FlyingSwordSword (2).webp",
      "Flying Sword/FlyingSwordSword (5).webp"
    ]
  },
  {
    "name": "Fomorian",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Giant",
    "hp": 149,
    "ac": 14,
    "cr": "8",
    "color": "#FB923C",
    "srd": false,
    "variants": [
      "Fomorian/FemorianFemale (1).webp",
      "Fomorian/FemorianFemaleNSFW (2).webp",
      "Fomorian/FemorianFemaleNSFW (5).webp",
      "Fomorian/FemorianMale (1).webp",
      "Fomorian/FemorianMale (4).webp",
      "Fomorian/FemorianMale (7).webp"
    ]
  },
  {
    "name": "Frog",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 11,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Frog/Frog (1).webp",
      "Frog/Frog (8).webp",
      "Frog/Frog (15).webp",
      "Frog/Frog (22).webp",
      "Frog/Toad (6).webp",
      "Frog/Toad (13).webp"
    ]
  },
  {
    "name": "Frost Giant",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Giant",
    "hp": 138,
    "ac": 15,
    "cr": "8",
    "color": "#FB923C",
    "srd": true,
    "variants": [
      "Frost Giant/FrostGiantFemale (1).webp",
      "Frost Giant/FrostGiantFemale (10).webp",
      "Frost Giant/FrostGiantFemale (19).webp",
      "Frost Giant/FrostGiantFemale (28).webp",
      "Frost Giant/FrostGiantMale (8).webp",
      "Frost Giant/FrostGiantMale (17).webp"
    ]
  },
  {
    "name": "Galeb Duhr",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Elemental",
    "hp": 85,
    "ac": 16,
    "cr": "6",
    "color": "#38BDF8",
    "srd": false,
    "variants": [
      "Galeb Duhr/GalebDuhr (1).webp",
      "Galeb Duhr/GalebDuhr (13).webp",
      "Galeb Duhr/GalebDuhr (17).webp",
      "Galeb Duhr/GalebDuhr (21).webp",
      "Galeb Duhr/GalebDuhr (25).webp",
      "Galeb Duhr/GalebDuhr (29).webp"
    ]
  },
  {
    "name": "Gargoyle",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Elemental",
    "hp": 52,
    "ac": 15,
    "cr": "2",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Gargoyle/Gargoyle (1).webp",
      "Gargoyle/Gargoyle (5).webp",
      "Gargoyle/Gargoyle (9).webp",
      "Gargoyle/Gargoyle (13).webp",
      "Gargoyle/Gargoyle (17).webp",
      "Gargoyle/Gargoyle (21).webp"
    ]
  },
  {
    "name": "Gas Spore",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Plant",
    "hp": 1,
    "ac": 5,
    "cr": "1/2",
    "color": "#22C55E",
    "srd": false,
    "variants": [
      "Gas Spore/GasSpore (1).webp",
      "Gas Spore/GasSpore (4).webp",
      "Gas Spore/GasSpore (7).webp",
      "Gas Spore/GasSpore (10).webp",
      "Gas Spore/GasSpore (13).webp",
      "Gas Spore/GasSpore (16).webp"
    ]
  },
  {
    "name": "Gelatinous Cube",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Ooze",
    "hp": 84,
    "ac": 6,
    "cr": "2",
    "color": "#84CC16",
    "srd": true,
    "variants": [
      "Gelatinous Cube/GelatinousCubeInvisible (1).webp",
      "Gelatinous Cube/GelatinousCubeTransparent (1).webp",
      "Gelatinous Cube/GelatinousCubeTransparent (3).webp",
      "Gelatinous Cube/GelatinousCubeVisible (2).webp",
      "Gelatinous Cube/GelatinousCubeVisible (4).webp",
      "Gelatinous Cube/GelatinousCubeVisible (6).webp"
    ]
  },
  {
    "name": "Ghast",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 36,
    "ac": 13,
    "cr": "2",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Ghast/GhastFemale (1).webp",
      "Ghast/GhastFemale (8).webp",
      "Ghast/GhastFemale (15).webp",
      "Ghast/GhastMale (1).webp",
      "Ghast/GhastMale (8).webp",
      "Ghast/GhastMale (15).webp"
    ]
  },
  {
    "name": "Ghost",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 45,
    "ac": 11,
    "cr": "4",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Ghost/Ghost (1).webp",
      "Ghost/GhostFemale (1).webp",
      "Ghost/GhostFemale (8).webp",
      "Ghost/GhostFemale (15).webp",
      "Ghost/GhostFemale (22).webp",
      "Ghost/GhostMale (4).webp"
    ]
  },
  {
    "name": "Ghoul",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 22,
    "ac": 12,
    "cr": "1",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Ghoul/GhoulFemale (1).webp",
      "Ghoul/GhoulFemale (11).webp",
      "Ghoul/GhoulFemale (21).webp",
      "Ghoul/GhoulMale (5).webp",
      "Ghoul/GhoulMale (15).webp",
      "Ghoul/GhoulMale (25).webp"
    ]
  },
  {
    "name": "Giant Ape",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 157,
    "ac": 12,
    "cr": "7",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Ape/GiantApeGorilla (1).webp",
      "Giant Ape/GiantApeGorilla (7).webp",
      "Giant Ape/GiantApeGorilla (13).webp",
      "Giant Ape/GiantApeGorilla (19).webp",
      "Giant Ape/GiantApeOrangutan (1).webp",
      "Giant Ape/GiantApeOrangutan (7).webp"
    ]
  },
  {
    "name": "Giant Badger",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 13,
    "ac": 10,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Badger/GiantBadgerSummer (1).webp",
      "Giant Badger/GiantBadgerSummer (5).webp",
      "Giant Badger/GiantBadgerSummer (9).webp",
      "Giant Badger/GiantBadgerSummer (13).webp",
      "Giant Badger/GiantBadgerSummer (17).webp",
      "Giant Badger/GiantBadgerSummer (21).webp"
    ]
  },
  {
    "name": "Giant Bat",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 22,
    "ac": 13,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Bat/GiantBat (1).webp",
      "Giant Bat/GiantBat (4).webp",
      "Giant Bat/GiantBat (7).webp",
      "Giant Bat/GiantBat (10).webp",
      "Giant Bat/GiantBat (13).webp",
      "Giant Bat/GiantBat (16).webp"
    ]
  },
  {
    "name": "Giant Boar",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 42,
    "ac": 12,
    "cr": "2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Boar/GiantBoarSummer (1).webp",
      "Giant Boar/GiantBoarSummer (5).webp",
      "Giant Boar/GiantBoarSummer (9).webp",
      "Giant Boar/GiantBoarWinter (1).webp",
      "Giant Boar/GiantBoarWinter (5).webp",
      "Giant Boar/GiantBoarWinter (9).webp"
    ]
  },
  {
    "name": "Giant Centipede",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Beast",
    "hp": 4,
    "ac": 13,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Centipede/GiantCentipede (1).webp",
      "Giant Centipede/GiantCentipede (5).webp",
      "Giant Centipede/GiantCentipede (9).webp",
      "Giant Centipede/GiantCentipede (13).webp",
      "Giant Centipede/GiantCentipede (17).webp",
      "Giant Centipede/GiantCentipede (21).webp"
    ]
  },
  {
    "name": "Giant Constrictor Snake",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 60,
    "ac": 12,
    "cr": "2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Constrictor Snake/GiantConstrictorSnakeDesert (1).webp",
      "Giant Constrictor Snake/GiantConstrictorSnakeDesert (8).webp",
      "Giant Constrictor Snake/GiantConstrictorSnakeForest (6).webp",
      "Giant Constrictor Snake/GiantConstrictorSnakeSwamp (6).webp",
      "Giant Constrictor Snake/GiantConstrictorSnakeUnderdark (2).webp",
      "Giant Constrictor Snake/GiantConstrictorSnakeUnderwater (1).webp"
    ]
  },
  {
    "name": "Giant Crab",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 13,
    "ac": 15,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Crab/GiantCrab (1).webp",
      "Giant Crab/GiantCrab (5).webp",
      "Giant Crab/GiantCrab (9).webp",
      "Giant Crab/GiantCrab (13).webp",
      "Giant Crab/GiantCrab (17).webp",
      "Giant Crab/GiantCrab (21).webp"
    ]
  },
  {
    "name": "Giant Crocodile",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 85,
    "ac": 14,
    "cr": "5",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Crocodile/GiantCrocodile (1).webp",
      "Giant Crocodile/GiantCrocodile (6).webp",
      "Giant Crocodile/GiantCrocodile (11).webp",
      "Giant Crocodile/GiantCrocodile (16).webp",
      "Giant Crocodile/GiantCrocodile (21).webp",
      "Giant Crocodile/GiantCrocodile (26).webp"
    ]
  },
  {
    "name": "Giant Eagle",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 26,
    "ac": 13,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Eagle/GiantEagle (1).webp",
      "Giant Eagle/GiantEagle (5).webp",
      "Giant Eagle/GiantEagle (9).webp",
      "Giant Eagle/GiantEagle (13).webp",
      "Giant Eagle/GiantEagle (17).webp",
      "Giant Eagle/GiantEagle (21).webp"
    ]
  },
  {
    "name": "Giant Elk",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 42,
    "ac": 14,
    "cr": "2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Elk/GiantElkAlbinoForest (1).webp",
      "Giant Elk/GiantElkAlbinoForest (6).webp",
      "Giant Elk/GiantElkForest (4).webp",
      "Giant Elk/GiantElkForest (9).webp",
      "Giant Elk/GiantElkForest (14).webp",
      "Giant Elk/GiantElkMountains (3).webp"
    ]
  },
  {
    "name": "Giant Fire Beetle",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Beast",
    "hp": 4,
    "ac": 13,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Fire Beetle/GiantFireBeetle (1).webp",
      "Giant Fire Beetle/GiantFireBeetle (4).webp",
      "Giant Fire Beetle/GiantFireBeetle (7).webp",
      "Giant Fire Beetle/GiantFireBeetle (10).webp",
      "Giant Fire Beetle/GiantFireBeetle (13).webp",
      "Giant Fire Beetle/GiantFireBeetle (16).webp"
    ]
  },
  {
    "name": "Giant Frog",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 18,
    "ac": 11,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Frog/GiantFrog (1).webp",
      "Giant Frog/GiantFrog (4).webp",
      "Giant Frog/GiantFrog (7).webp",
      "Giant Frog/GiantFrog (10).webp",
      "Giant Frog/GiantFrog (13).webp",
      "Giant Frog/GiantFrog (16).webp"
    ]
  },
  {
    "name": "Giant Goat",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 19,
    "ac": 11,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Goat/GiantGoat (1).webp",
      "Giant Goat/GiantGoat (5).webp",
      "Giant Goat/GiantGoat (9).webp",
      "Giant Goat/GiantGoat (13).webp",
      "Giant Goat/GiantGoat (17).webp",
      "Giant Goat/GiantGoat (21).webp"
    ]
  },
  {
    "name": "Giant Hyena",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 45,
    "ac": 12,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Hyena/GiantHyena (1).webp",
      "Giant Hyena/GiantHyena (4).webp",
      "Giant Hyena/GiantHyena (7).webp",
      "Giant Hyena/GiantHyena (10).webp",
      "Giant Hyena/GiantHyena (13).webp",
      "Giant Hyena/GiantHyena (16).webp"
    ]
  },
  {
    "name": "Giant Lizard",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 19,
    "ac": 12,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Lizard/GiantLizardSwamp (1).webp",
      "Giant Lizard/GiantLizardSwamp (10).webp",
      "Giant Lizard/GiantLizardSwamp (19).webp",
      "Giant Lizard/GiantLizardUnderdark (9).webp",
      "Giant Lizard/GiantLizardUnderdark (18).webp",
      "Giant Lizard/GiantLizardUnderwater (9).webp"
    ]
  },
  {
    "name": "Giant Octopus",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 52,
    "ac": 11,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Octopus/GiantOctopus (1).webp",
      "Giant Octopus/GiantOctopus (4).webp",
      "Giant Octopus/GiantOctopus (7).webp",
      "Giant Octopus/GiantOctopus (10).webp",
      "Giant Octopus/GiantOctopus (13).webp",
      "Giant Octopus/GiantOctopus (16).webp"
    ]
  },
  {
    "name": "Giant Owl",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 19,
    "ac": 12,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Owl/GiantOwlArctic (1).webp",
      "Giant Owl/GiantOwlArctic (4).webp",
      "Giant Owl/GiantOwlArctic (7).webp",
      "Giant Owl/GiantOwlForest (1).webp",
      "Giant Owl/GiantOwlForest (4).webp",
      "Giant Owl/GiantOwlForest (7).webp"
    ]
  },
  {
    "name": "Giant Poisonous Snake",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 11,
    "ac": 14,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Poisonous Snake/GiantPoisonousSnakeDesert (1).webp",
      "Giant Poisonous Snake/GiantPoisonousSnakeDesert (4).webp",
      "Giant Poisonous Snake/GiantPoisonousSnakeSwamp (1).webp",
      "Giant Poisonous Snake/GiantPoisonousSnakeSwamp (4).webp",
      "Giant Poisonous Snake/GiantPoisonousSnakeSwamp (7).webp",
      "Giant Poisonous Snake/GiantPoisonousSnakeUnderwater (1).webp"
    ]
  },
  {
    "name": "Giant Rat",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Beast",
    "hp": 7,
    "ac": 12,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Rat/GiantRatForest (1).webp",
      "Giant Rat/GiantRatSwamp (2).webp",
      "Giant Rat/GiantRatSwamp (11).webp",
      "Giant Rat/GiantRatUnderdark (4).webp",
      "Giant Rat/GiantRatUnderdark (13).webp",
      "Giant Rat/GiantRatUrban (6).webp"
    ]
  },
  {
    "name": "Giant Scorpion",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 52,
    "ac": 15,
    "cr": "3",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Scorpion/GiantScorpion (1).webp",
      "Giant Scorpion/GiantScorpion (4).webp",
      "Giant Scorpion/GiantScorpion (7).webp",
      "Giant Scorpion/GiantScorpion (10).webp",
      "Giant Scorpion/GiantScorpion (13).webp",
      "Giant Scorpion/GiantScorpion (16).webp"
    ]
  },
  {
    "name": "Giant Seahorse",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 16,
    "ac": 13,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Seahorse/GiantSeahorse (1).webp",
      "Giant Seahorse/GiantSeahorse (4).webp",
      "Giant Seahorse/GiantSeahorse (7).webp",
      "Giant Seahorse/GiantSeahorse (10).webp",
      "Giant Seahorse/GiantSeahorse (13).webp",
      "Giant Seahorse/GiantSeahorse (16).webp"
    ]
  },
  {
    "name": "Giant Shark",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 126,
    "ac": 13,
    "cr": "5",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Shark/GiantShark (1).webp",
      "Giant Shark/GiantShark (6).webp",
      "Giant Shark/GiantShark (11).webp",
      "Giant Shark/GiantShark (16).webp",
      "Giant Shark/GiantShark (21).webp",
      "Giant Shark/GiantShark (26).webp"
    ]
  },
  {
    "name": "Giant Spider",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 26,
    "ac": 14,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Spider/GiantSpider (1).webp",
      "Giant Spider/GiantSpiderForest (2).webp",
      "Giant Spider/GiantSpiderForest (14).webp",
      "Giant Spider/GiantSpiderSwamp (7).webp",
      "Giant Spider/GiantSpiderUnderdark (9).webp",
      "Giant Spider/GiantSpiderUrban (6).webp"
    ]
  },
  {
    "name": "Giant Toad",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 39,
    "ac": 11,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Toad/GiantToadSwamp (1).webp",
      "Giant Toad/GiantToadSwamp (5).webp",
      "Giant Toad/GiantToadSwamp (9).webp",
      "Giant Toad/GiantToadSwamp (13).webp",
      "Giant Toad/GiantToadSwamp (17).webp",
      "Giant Toad/GiantToadUnderdark (3).webp"
    ]
  },
  {
    "name": "Giant Vulture",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 22,
    "ac": 10,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Vulture/GiantVulture (1).webp",
      "Giant Vulture/GiantVulture (4).webp",
      "Giant Vulture/GiantVulture (7).webp",
      "Giant Vulture/GiantVulture (10).webp",
      "Giant Vulture/GiantVulture (13).webp",
      "Giant Vulture/GiantVulture (16).webp"
    ]
  },
  {
    "name": "Giant Wasp",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 13,
    "ac": 12,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Wasp/GiantWaspBeehive (1).webp",
      "Giant Wasp/GiantWaspBeehive (5).webp",
      "Giant Wasp/GiantWaspBeehive (9).webp",
      "Giant Wasp/GiantWaspBeehive (13).webp",
      "Giant Wasp/GiantWaspForest (4).webp",
      "Giant Wasp/GiantWaspForest (8).webp"
    ]
  },
  {
    "name": "Giant Weasel",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 9,
    "ac": 13,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Weasel/GiantWeaselForest (1).webp",
      "Giant Weasel/GiantWeaselForest (5).webp",
      "Giant Weasel/GiantWeaselForest (9).webp",
      "Giant Weasel/GiantWeaselForest (13).webp",
      "Giant Weasel/GiantWeaselForest (17).webp",
      "Giant Weasel/GiantWeaselForest (21).webp"
    ]
  },
  {
    "name": "Giant Wolf Spider",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 11,
    "ac": 13,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Giant Wolf Spider/GiantWolfSpiderDesert (1).webp",
      "Giant Wolf Spider/GiantWolfSpiderDesert (4).webp",
      "Giant Wolf Spider/GiantWolfSpiderDesert (7).webp",
      "Giant Wolf Spider/GiantWolfSpiderDesert (10).webp",
      "Giant Wolf Spider/GiantWolfSpiderForest (1).webp",
      "Giant Wolf Spider/GiantWolfSpiderForest (4).webp"
    ]
  },
  {
    "name": "Gibbering Mouther",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Aberration",
    "hp": 67,
    "ac": 9,
    "cr": "2",
    "color": "#C084FC",
    "srd": true,
    "variants": [
      "Gibbering Mouther/GibberingMouther (1).webp",
      "Gibbering Mouther/GibberingMouther (5).webp",
      "Gibbering Mouther/GibberingMouther (9).webp",
      "Gibbering Mouther/GibberingMouther (13).webp",
      "Gibbering Mouther/GibberingMouther (17).webp",
      "Gibbering Mouther/GibberingMouther (21).webp"
    ]
  },
  {
    "name": "Githyanki Knight",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 91,
    "ac": 18,
    "cr": "8",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Githyanki Knight/GithyankiKnightFemale (1).webp",
      "Githyanki Knight/GithyankiKnightFemale (3).webp",
      "Githyanki Knight/GithyankiKnightFemale (5).webp",
      "Githyanki Knight/GithyankiKnightFemale (7).webp",
      "Githyanki Knight/GithyankiKnightFemale (9).webp",
      "Githyanki Knight/GithyankiKnightMale (2).webp"
    ]
  },
  {
    "name": "Githyanki Warrior",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 49,
    "ac": 17,
    "cr": "3",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Githyanki Warrior/GithyankiWarriorFemale (1).webp",
      "Githyanki Warrior/GithyankiWarriorFemale (5).webp",
      "Githyanki Warrior/GithyankiWarriorFemale (9).webp",
      "Githyanki Warrior/GithyankiWarriorFemale (13).webp",
      "Githyanki Warrior/GithyankiWarriorFemale (17).webp",
      "Githyanki Warrior/GithyankiWarriorMale (1).webp"
    ]
  },
  {
    "name": "Githzerai Monk",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 38,
    "ac": 14,
    "cr": "2",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Githzerai Monk/GitheraiMonkFemale (1).webp",
      "Githzerai Monk/GitheraiMonkFemale (3).webp",
      "Githzerai Monk/GitheraiMonkFemale (5).webp",
      "Githzerai Monk/GitheraiMonkFemale (7).webp",
      "Githzerai Monk/GitheraiMonkFemale (9).webp",
      "Githzerai Monk/GitheraiMonkMale (1).webp"
    ]
  },
  {
    "name": "Githzerai Zerth",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 84,
    "ac": 17,
    "cr": "6",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Githzerai Zerth/GitheraiZerthFemale (1).webp",
      "Githzerai Zerth/GitheraiZerthFemale (2).webp",
      "Githzerai Zerth/GitheraiZerthFemale (3).webp",
      "Githzerai Zerth/GitheraiZerthFemale (4).webp",
      "Githzerai Zerth/GitheraiZerthFemale (5).webp",
      "Githzerai Zerth/GitheraiZerthMale (1).webp"
    ]
  },
  {
    "name": "Glabrezu",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Fiend",
    "hp": 157,
    "ac": 17,
    "cr": "9",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Glabrezu/Glabrezu (1).webp",
      "Glabrezu/Glabrezu (5).webp",
      "Glabrezu/Glabrezu (9).webp",
      "Glabrezu/Glabrezu (13).webp",
      "Glabrezu/Glabrezu (17).webp",
      "Glabrezu/Glabrezu (21).webp"
    ]
  },
  {
    "name": "Gladiator",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 112,
    "ac": 16,
    "cr": "5",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Gladiator/GladiatorDragonborn (1).webp",
      "Gladiator/GladiatorDwarfMale (17).webp",
      "Gladiator/GladiatorElfMale (12).webp",
      "Gladiator/GladiatorHalflingMale (2).webp",
      "Gladiator/GladiatorHumanFemale (6).webp",
      "Gladiator/GladiatorHumanMale (18).webp"
    ]
  },
  {
    "name": "Gnoll",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 22,
    "ac": 15,
    "cr": "1/2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Gnoll/GnollBow (1).webp",
      "Gnoll/GnollBow (5).webp",
      "Gnoll/GnollSpear (3).webp",
      "Gnoll/GnollSpear (7).webp",
      "Gnoll/GnollSpear (11).webp",
      "Gnoll/GnollSpear (15).webp"
    ]
  },
  {
    "name": "Gnoll Fang of Yeenoghu",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 65,
    "ac": 14,
    "cr": "4",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Gnoll Fang of Yeenoghu/GnollFangOfYeenoghu (1).webp",
      "Gnoll Fang of Yeenoghu/GnollFangOfYeenoghu (5).webp",
      "Gnoll Fang of Yeenoghu/GnollFangOfYeenoghu (9).webp",
      "Gnoll Fang of Yeenoghu/GnollFangOfYeenoghu (13).webp",
      "Gnoll Fang of Yeenoghu/GnollFangOfYeenoghu (17).webp",
      "Gnoll Fang of Yeenoghu/GnollFangOfYeenoghu (21).webp"
    ]
  },
  {
    "name": "Gnoll Pack Lord",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 49,
    "ac": 15,
    "cr": "2",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Gnoll Pack Lord/GnollPackLord (1).webp",
      "Gnoll Pack Lord/GnollPackLord (5).webp",
      "Gnoll Pack Lord/GnollPackLord (9).webp",
      "Gnoll Pack Lord/GnollPackLord (13).webp",
      "Gnoll Pack Lord/GnollPackLord (17).webp",
      "Gnoll Pack Lord/GnollPackLordDemonic (3).webp"
    ]
  },
  {
    "name": "Goat",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 4,
    "ac": 10,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Goat/GoatGrassland (1).webp",
      "Goat/GoatGrassland (4).webp",
      "Goat/GoatHill (2).webp",
      "Goat/GoatMountain (2).webp",
      "Goat/GoatMountain (5).webp",
      "Goat/GoatUrban (1).webp"
    ]
  },
  {
    "name": "Goblin",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Humanoid",
    "hp": 7,
    "ac": 15,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Goblin/GoblinForestMaleGraygreenMelee (1).webp",
      "Goblin/GoblinForestMaleRedMelee (5).webp",
      "Goblin/GoblinGrasslandMaleGraygreenRanged (9).webp",
      "Goblin/GoblinGrasslandMaleRedMelee (3).webp",
      "Goblin/GoblinHillMaleRedMelee (2).webp",
      "Goblin/GoblinUnderdarkMaleGraygreenRanged (7).webp"
    ]
  },
  {
    "name": "Goblin Boss",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Humanoid",
    "hp": 21,
    "ac": 17,
    "cr": "1",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Goblin Boss/GoblinBossMaleGraygreenForest (1).webp",
      "Goblin Boss/GoblinBossMaleGraygreenUnderdark (2).webp",
      "Goblin Boss/GoblinBossMaleGreenHills (3).webp",
      "Goblin Boss/GoblinBossMaleOrangeHills (3).webp",
      "Goblin Boss/GoblinBossMaleRedForest (2).webp",
      "Goblin Boss/GoblinBossMaleRedUnderdark (2).webp"
    ]
  },
  {
    "name": "Gold Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 60,
    "ac": 17,
    "cr": "3",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Gold Dragon Wyrmling/GoldDragonWyrmling (1).webp",
      "Gold Dragon Wyrmling/GoldDragonWyrmling (3).webp",
      "Gold Dragon Wyrmling/GoldDragonWyrmling (5).webp",
      "Gold Dragon Wyrmling/GoldDragonWyrmling (7).webp",
      "Gold Dragon Wyrmling/GoldDragonWyrmling (9).webp",
      "Gold Dragon Wyrmling/GoldDragonWyrmling (11).webp"
    ]
  },
  {
    "name": "Gorgon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 114,
    "ac": 19,
    "cr": "5",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Gorgon/Gorgon (1).webp",
      "Gorgon/Gorgon (4).webp",
      "Gorgon/Gorgon (7).webp",
      "Gorgon/Gorgon (10).webp",
      "Gorgon/Gorgon (13).webp",
      "Gorgon/Gorgon (16).webp"
    ]
  },
  {
    "name": "Gray Ooze",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Ooze",
    "hp": 22,
    "ac": 8,
    "cr": "1/2",
    "color": "#84CC16",
    "srd": true,
    "variants": [
      "Gray Ooze/GrayOozeDissolving (1).webp",
      "Gray Ooze/GrayOozeDissolving (4).webp",
      "Gray Ooze/GrayOozeHidden (3).webp",
      "Gray Ooze/GrayOozeHidden (6).webp",
      "Gray Ooze/GrayOozeTentacles (1).webp",
      "Gray Ooze/GrayOozeTentacles (4).webp"
    ]
  },
  {
    "name": "Gray Slaad",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Aberration",
    "hp": 127,
    "ac": 18,
    "cr": "9",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Gray Slaad/GraySlaad (1).webp",
      "Gray Slaad/GraySlaad (3).webp",
      "Gray Slaad/GraySlaad (5).webp",
      "Gray Slaad/GraySlaad (7).webp",
      "Gray Slaad/GraySlaad (9).webp",
      "Gray Slaad/GraySlaad (11).webp"
    ]
  },
  {
    "name": "Green Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 38,
    "ac": 17,
    "cr": "2",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Green Dragon Wyrmling/GreenDragonWyrmling (1).webp",
      "Green Dragon Wyrmling/GreenDragonWyrmling (3).webp",
      "Green Dragon Wyrmling/GreenDragonWyrmling (5).webp",
      "Green Dragon Wyrmling/GreenDragonWyrmling (7).webp",
      "Green Dragon Wyrmling/GreenDragonWyrmling (9).webp",
      "Green Dragon Wyrmling/GreenDragonWyrmling (11).webp"
    ]
  },
  {
    "name": "Green Hag",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fey",
    "hp": 82,
    "ac": 17,
    "cr": "3",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Green Hag/GreenHag (1).webp",
      "Green Hag/GreenHag (5).webp",
      "Green Hag/GreenHag (9).webp",
      "Green Hag/GreenHag (13).webp",
      "Green Hag/GreenHag (17).webp",
      "Green Hag/GreenHag (21).webp"
    ]
  },
  {
    "name": "Green Slaad",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Aberration",
    "hp": 127,
    "ac": 16,
    "cr": "8",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Green Slaad/GreenSlaad (1).webp",
      "Green Slaad/GreenSlaad (5).webp",
      "Green Slaad/GreenSlaad (9).webp",
      "Green Slaad/GreenSlaad (13).webp",
      "Green Slaad/GreenSlaad (17).webp",
      "Green Slaad/GreenSlaad (21).webp"
    ]
  },
  {
    "name": "Grell",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Aberration",
    "hp": 55,
    "ac": 12,
    "cr": "3",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Grell/Grell (1).webp",
      "Grell/Grell (4).webp",
      "Grell/Grell (7).webp",
      "Grell/Grell (10).webp",
      "Grell/Grell (13).webp",
      "Grell/Grell (16).webp"
    ]
  },
  {
    "name": "Griffon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 59,
    "ac": 12,
    "cr": "2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Griffon/Griffon (1).webp",
      "Griffon/Griffon (4).webp",
      "Griffon/Griffon (7).webp",
      "Griffon/Griffon (10).webp",
      "Griffon/Griffon (13).webp",
      "Griffon/Griffon (16).webp"
    ]
  },
  {
    "name": "Grimlock",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 11,
    "ac": 11,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Grimlock/GrimlockFemale (1).webp",
      "Grimlock/GrimlockFemale (9).webp",
      "Grimlock/GrimlockFemale (17).webp",
      "Grimlock/GrimlockMale (6).webp",
      "Grimlock/GrimlockMale (14).webp",
      "Grimlock/GrimlockMale (22).webp"
    ]
  },
  {
    "name": "Guard",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 11,
    "ac": 16,
    "cr": "1/8",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Guard/GuardDragonborn (1).webp",
      "Guard/GuardDwarfMale (15).webp",
      "Guard/GuardElfFemale (29).webp",
      "Guard/GuardHalflingMale (6).webp",
      "Guard/GuardHumanFemale (13).webp",
      "Guard/GuardHumanMale (38).webp"
    ]
  },
  {
    "name": "Guardian Naga",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 127,
    "ac": 18,
    "cr": "10",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Guardian Naga/GuardianNagaMale (1).webp",
      "Guardian Naga/GuardianNagaMale (4).webp",
      "Guardian Naga/GuradianNagaFemale (3).webp",
      "Guardian Naga/GuradianNagaFemale (6).webp",
      "Guardian Naga/GuradianNagaFemale (9).webp",
      "Guardian Naga/GuradianNagaFemale (12).webp"
    ]
  },
  {
    "name": "Half-Ogre",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Giant",
    "hp": 30,
    "ac": 12,
    "cr": "1",
    "color": "#FB923C",
    "srd": false,
    "variants": [
      "Half-Ogre/HalfOgreFemale (1).webp",
      "Half-Ogre/HalfOgreMale (3).webp",
      "Half-Ogre/HalfOgreMale (8).webp",
      "Half-Ogre/HalfOgreMale (13).webp",
      "Half-Ogre/HalfOgreMale (18).webp",
      "Half-Ogre/HalfOgreMale (23).webp"
    ]
  },
  {
    "name": "Harpy",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 38,
    "ac": 11,
    "cr": "1",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Harpy/Harpy (1).webp",
      "Harpy/Harpy (3).webp",
      "Harpy/Harpy (5).webp",
      "Harpy/Harpy (7).webp",
      "Harpy/Harpy (9).webp",
      "Harpy/Harpy (11).webp"
    ]
  },
  {
    "name": "Hawk",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 13,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Hawk/HawkCostal (1).webp",
      "Hawk/HawkCostal (9).webp",
      "Hawk/HawkForest (6).webp",
      "Hawk/HawkForest (14).webp",
      "Hawk/HawkGrassland (6).webp",
      "Hawk/HawkUrban (6).webp"
    ]
  },
  {
    "name": "Hellhound",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 45,
    "ac": 15,
    "cr": "3",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Hellhound/Hellhound (1).webp",
      "Hellhound/Hellhound (4).webp",
      "Hellhound/Hellhound (7).webp",
      "Hellhound/Hellhound (10).webp",
      "Hellhound/Hellhound (13).webp",
      "Hellhound/Hellhound (16).webp"
    ]
  },
  {
    "name": "Helmed Horror",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Construct",
    "hp": 60,
    "ac": 20,
    "cr": "4",
    "color": "#94A3B8",
    "srd": false,
    "variants": [
      "Helmed Horror/HelmedHorror (1).webp",
      "Helmed Horror/HelmedHorror (7).webp",
      "Helmed Horror/HelmedHorror (13).webp",
      "Helmed Horror/HelmedHorror (19).webp",
      "Helmed Horror/HelmedHorror (25).webp",
      "Helmed Horror/HelmedHorrorSamurai (6).webp"
    ]
  },
  {
    "name": "Hezrou",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Fiend",
    "hp": 136,
    "ac": 16,
    "cr": "8",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Hezrou/HezrouGrey (1).webp",
      "Hezrou/HezrouGrey (4).webp",
      "Hezrou/HezrouGrey (7).webp",
      "Hezrou/HezrouGrey (10).webp",
      "Hezrou/HezrouGrey (13).webp",
      "Hezrou/HezrouOrange (1).webp"
    ]
  },
  {
    "name": "Hill Giant",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Giant",
    "hp": 105,
    "ac": 13,
    "cr": "5",
    "color": "#FB923C",
    "srd": true,
    "variants": [
      "Hill Giant/HillGiantFemale (1).webp",
      "Hill Giant/HillGiantFemale (7).webp",
      "Hill Giant/HillGiantMale (1).webp",
      "Hill Giant/HillGiantMale (7).webp",
      "Hill Giant/HillGiantMale (13).webp",
      "Hill Giant/HillGiantMale (19).webp"
    ]
  },
  {
    "name": "Hippogriff",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 19,
    "ac": 11,
    "cr": "1",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Hippogriff/HippogriffArmored (1).webp",
      "Hippogriff/HippogriffArmored (8).webp",
      "Hippogriff/HippogriffMountains (4).webp",
      "Hippogriff/HippogriffMountains (11).webp",
      "Hippogriff/HippogriffMountains (18).webp",
      "Hippogriff/HippogriffMountains (25).webp"
    ]
  },
  {
    "name": "Hobgoblin",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 11,
    "ac": 18,
    "cr": "1/2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Hobgoblin/HobgoblinArmycampMelee (1).webp",
      "Hobgoblin/HobgoblinDesertMelee (9).webp",
      "Hobgoblin/HobgoblinForestMelee (4).webp",
      "Hobgoblin/HobgoblinHillsMelee (2).webp",
      "Hobgoblin/HobgoblinHillsMelee (17).webp",
      "Hobgoblin/HobgoblinUnderdarkMelee (3).webp"
    ]
  },
  {
    "name": "Hobgoblin Captain",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 39,
    "ac": 17,
    "cr": "3",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Hobgoblin Captain/HobgoblinCaptainArmy (1).webp",
      "Hobgoblin Captain/HobgoblinCaptainDesert (6).webp",
      "Hobgoblin Captain/HobgoblinCaptainForest (3).webp",
      "Hobgoblin Captain/HobgoblinCaptainHills (2).webp",
      "Hobgoblin Captain/HobgoblinCaptainUnderdark (5).webp",
      "Hobgoblin Captain/HobgoblinCaptainUnderdark (19).webp"
    ]
  },
  {
    "name": "Hobgoblin Warlord",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 97,
    "ac": 20,
    "cr": "6",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Hobgoblin Warlord/HobgoblinWarlordDesert (1).webp",
      "Hobgoblin Warlord/HobgoblinWarlordDesert (8).webp",
      "Hobgoblin Warlord/HobgoblinWarlordForest (2).webp",
      "Hobgoblin Warlord/HobgoblinWarlordHills (1).webp",
      "Hobgoblin Warlord/HobgoblinWarlordHills (8).webp",
      "Hobgoblin Warlord/HobgoblinWarlordUnderdark (1).webp"
    ]
  },
  {
    "name": "Homunculus",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Construct",
    "hp": 5,
    "ac": 13,
    "cr": "0",
    "color": "#94A3B8",
    "srd": true,
    "variants": [
      "Homunculus/Homunculus (1).webp",
      "Homunculus/Homunculus (4).webp",
      "Homunculus/Homunculus (7).webp",
      "Homunculus/Homunculus (10).webp",
      "Homunculus/Homunculus (13).webp",
      "Homunculus/Homunculus (16).webp"
    ]
  },
  {
    "name": "Hook Horror",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 75,
    "ac": 15,
    "cr": "3",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Hook Horror/HookHorror (1).webp",
      "Hook Horror/HookHorror (3).webp",
      "Hook Horror/HookHorror (5).webp",
      "Hook Horror/HookHorror (7).webp",
      "Hook Horror/HookHorror (9).webp",
      "Hook Horror/HookHorror (11).webp"
    ]
  },
  {
    "name": "Hunter Shark",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 45,
    "ac": 12,
    "cr": "2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Hunter Shark/HunterShark (1).webp",
      "Hunter Shark/HunterShark (5).webp",
      "Hunter Shark/HunterShark (9).webp",
      "Hunter Shark/HunterShark (13).webp",
      "Hunter Shark/HunterShark (17).webp",
      "Hunter Shark/HunterShark (21).webp"
    ]
  },
  {
    "name": "Hydra",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Monstrosity",
    "hp": 172,
    "ac": 15,
    "cr": "8",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Hydra/Hydra (1).webp",
      "Hydra/Hydra (5).webp",
      "Hydra/Hydra (9).webp",
      "Hydra/Hydra (13).webp",
      "Hydra/Hydra (17).webp",
      "Hydra/Hydra (21).webp"
    ]
  },
  {
    "name": "Hyena",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 5,
    "ac": 11,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Hyena/Hyena (1).webp",
      "Hyena/Hyena (5).webp",
      "Hyena/Hyena (9).webp",
      "Hyena/Hyena (13).webp",
      "Hyena/Hyena (17).webp",
      "Hyena/Hyena (21).webp"
    ]
  },
  {
    "name": "Ice Mephit",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Elemental",
    "hp": 21,
    "ac": 11,
    "cr": "1/2",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Ice Mephit/IceMephit (1).webp",
      "Ice Mephit/IceMephit (3).webp",
      "Ice Mephit/IceMephit (5).webp",
      "Ice Mephit/IceMephit (7).webp",
      "Ice Mephit/IceMephit (9).webp",
      "Ice Mephit/IceMephit (11).webp"
    ]
  },
  {
    "name": "Imp",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Fiend (devil",
    "hp": 10,
    "ac": 13,
    "cr": "1",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Imp/Imp (1).webp",
      "Imp/Imp (5).webp",
      "Imp/Imp (9).webp",
      "Imp/Imp (13).webp",
      "Imp/Imp (17).webp",
      "Imp/Imp (21).webp"
    ]
  },
  {
    "name": "Incubus",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 66,
    "ac": 15,
    "cr": "4",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Incubus/Incubus (1).webp",
      "Incubus/Incubus (5).webp",
      "Incubus/Incubus (9).webp",
      "Incubus/Incubus (13).webp",
      "Incubus/Incubus (17).webp",
      "Incubus/Incubus (21).webp"
    ]
  },
  {
    "name": "Intellect Devourer",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Aberration",
    "hp": 21,
    "ac": 12,
    "cr": "2",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Intellect Devourer/IntellectDevourer (1).webp",
      "Intellect Devourer/IntellectDevourer (4).webp",
      "Intellect Devourer/IntellectDevourer (7).webp",
      "Intellect Devourer/IntellectDevourer (10).webp",
      "Intellect Devourer/IntellectDevourer (13).webp",
      "Intellect Devourer/IntellectDevourer (16).webp"
    ]
  },
  {
    "name": "Invisible Stalker",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Elemental",
    "hp": 104,
    "ac": 14,
    "cr": "6",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Invisible Stalker/InvisibleStalker (1).webp",
      "Invisible Stalker/InvisibleStalker (5).webp",
      "Invisible Stalker/InvisibleStalker (9).webp",
      "Invisible Stalker/InvisibleStalker (13).webp",
      "Invisible Stalker/InvisibleStalker (17).webp",
      "Invisible Stalker/InvisibleStalker (21).webp"
    ]
  },
  {
    "name": "Jackal",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Beast",
    "hp": 3,
    "ac": 12,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Jackal/JackalDesert (1).webp",
      "Jackal/JackalDesert (6).webp",
      "Jackal/JackalDesert (11).webp",
      "Jackal/JackalDesert (16).webp",
      "Jackal/JackalSteppe (5).webp",
      "Jackal/JackalSteppe (10).webp"
    ]
  },
  {
    "name": "Jackalwere",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 18,
    "ac": 12,
    "cr": "1/2",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Jackalwere/Jackalwere (1).webp",
      "Jackalwere/Jackalwere (2).webp",
      "Jackalwere/Jackalwere (3).webp",
      "Jackalwere/Jackalwere (4).webp",
      "Jackalwere/Jackalwere (5).webp",
      "Jackalwere/Jackalwere (6).webp"
    ]
  },
  {
    "name": "Kenku",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 13,
    "ac": 13,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Kenku/Kenku (1).webp",
      "Kenku/Kenku (4).webp",
      "Kenku/Kenku (7).webp",
      "Kenku/Kenku (10).webp",
      "Kenku/Kenku (13).webp",
      "Kenku/Kenku (16).webp"
    ]
  },
  {
    "name": "Killer Whale",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 90,
    "ac": 12,
    "cr": "3",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Killer Whale/KillerWhale (1).webp",
      "Killer Whale/KillerWhale (4).webp",
      "Killer Whale/KillerWhale (7).webp",
      "Killer Whale/KillerWhale (10).webp",
      "Killer Whale/KillerWhale (13).webp",
      "Killer Whale/KillerWhale (16).webp"
    ]
  },
  {
    "name": "Knight",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 52,
    "ac": 18,
    "cr": "3",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Knight/KightHalflingFemaleGood (1).webp",
      "Knight/KnightDragonbornGood (9).webp",
      "Knight/KnightDwarfMaleEvil (4).webp",
      "Knight/KnightEvil (17).webp",
      "Knight/KnightHalfElfFemaleGood (2).webp",
      "Knight/KnightHumanFemaleGood (13).webp"
    ]
  },
  {
    "name": "Kobold",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Humanoid",
    "hp": 5,
    "ac": 12,
    "cr": "1/8",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Kobold/KoboldArctic (1).webp",
      "Kobold/KoboldMountains (7).webp",
      "Kobold/KoboldUnderdark (15).webp",
      "Kobold/KoboldUnderdark (31).webp",
      "Kobold/KoboldUrban (14).webp",
      "Kobold/KoboldUrban (30).webp"
    ]
  },
  {
    "name": "Kuo-toa",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 18,
    "ac": 13,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Kuo-toa/KuoToa (1).webp",
      "Kuo-toa/KuoToa (5).webp",
      "Kuo-toa/KuoToa (9).webp",
      "Kuo-toa/KuoToa (13).webp",
      "Kuo-toa/KuoToa (17).webp",
      "Kuo-toa/KuoToa (21).webp"
    ]
  },
  {
    "name": "Kuo-toa Archpriest",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 97,
    "ac": 13,
    "cr": "6",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Kuo-toa Archpriest/KuoToaArchpriest (1).webp",
      "Kuo-toa Archpriest/KuoToaArchpriest (4).webp",
      "Kuo-toa Archpriest/KuoToaArchpriest (7).webp",
      "Kuo-toa Archpriest/KuoToaArchpriest (10).webp",
      "Kuo-toa Archpriest/KuoToaArchpriest (13).webp",
      "Kuo-toa Archpriest/KuoToaArchpriest (16).webp"
    ]
  },
  {
    "name": "Kuo-toa Monitor",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 65,
    "ac": 13,
    "cr": "3",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Kuo-toa Monitor/KuoToaMonitor (1).webp",
      "Kuo-toa Monitor/KuoToaMonitor (4).webp",
      "Kuo-toa Monitor/KuoToaMonitor (7).webp",
      "Kuo-toa Monitor/KuoToaMonitor (10).webp",
      "Kuo-toa Monitor/KuoToaMonitor (13).webp",
      "Kuo-toa Monitor/KuoToaMonitor (16).webp"
    ]
  },
  {
    "name": "Kuo-toa Whip",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 65,
    "ac": 11,
    "cr": "1",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Kuo-toa Whip/KuoToaWhip (1).webp",
      "Kuo-toa Whip/KuoToaWhip (3).webp",
      "Kuo-toa Whip/KuoToaWhip (5).webp",
      "Kuo-toa Whip/KuoToaWhip (7).webp",
      "Kuo-toa Whip/KuoToaWhip (9).webp",
      "Kuo-toa Whip/KuoToaWhip (11).webp"
    ]
  },
  {
    "name": "Lamia",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 97,
    "ac": 13,
    "cr": "4",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Lamia/Lamia (1).webp",
      "Lamia/Lamia (2).webp",
      "Lamia/Lamia (3).webp",
      "Lamia/Lamia (4).webp",
      "Lamia/Lamia (5).webp",
      "Lamia/Lamia (6).webp"
    ]
  },
  {
    "name": "Lemure",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 13,
    "ac": 7,
    "cr": "0",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Lemure/Lemure (1).webp",
      "Lemure/Lemure (10).webp",
      "Lemure/Lemure (19).webp",
      "Lemure/Lemure (28).webp",
      "Lemure/Lemure (37).webp",
      "Lemure/Lemure (46).webp"
    ]
  },
  {
    "name": "Lion",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 26,
    "ac": 12,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Lion/LionFemale (1).webp",
      "Lion/LionFemale (9).webp",
      "Lion/LionFemale (17).webp",
      "Lion/LionFemale (25).webp",
      "Lion/LionMale (1).webp",
      "Lion/LionMale (9).webp"
    ]
  },
  {
    "name": "Lizard",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 2,
    "ac": 10,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Lizard/LizardDesert (1).webp",
      "Lizard/LizardDesert (6).webp",
      "Lizard/LizardForest (3).webp",
      "Lizard/LizardForest (8).webp",
      "Lizard/LizardSwamp (2).webp",
      "Lizard/LizardUnderwater (3).webp"
    ]
  },
  {
    "name": "Lizard King",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 78,
    "ac": 15,
    "cr": "4",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Lizard King/LizardKing (1).webp",
      "Lizard King/LizardKing (5).webp",
      "Lizard King/LizardKing (9).webp",
      "Lizard King/LizardKing (13).webp",
      "Lizard King/LizardKing (17).webp",
      "Lizard King/LizardKing (21).webp"
    ]
  },
  {
    "name": "Lizard Queen",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 78,
    "ac": 15,
    "cr": "4",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Lizard Queen/LizardQueen (1).webp",
      "Lizard Queen/LizardQueen (2).webp",
      "Lizard Queen/LizardQueen (3).webp",
      "Lizard Queen/LizardQueen (4).webp",
      "Lizard Queen/LizardQueen (5).webp",
      "Lizard Queen/LizardQueen (6).webp"
    ]
  },
  {
    "name": "Lizardfolk",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 22,
    "ac": 15,
    "cr": "1/2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Lizardfolk/Lizardfolk (1).webp",
      "Lizardfolk/Lizardfolk (7).webp",
      "Lizardfolk/Lizardfolk (13).webp",
      "Lizardfolk/Lizardfolk (19).webp",
      "Lizardfolk/Lizardfolk (25).webp",
      "Lizardfolk/Lizardfolk (31).webp"
    ]
  },
  {
    "name": "Lizardfolk Shaman",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 27,
    "ac": 13,
    "cr": "2",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Lizardfolk Shaman/LizardfolkShaman (1).webp",
      "Lizardfolk Shaman/LizardfolkShaman (5).webp",
      "Lizardfolk Shaman/LizardfolkShaman (9).webp",
      "Lizardfolk Shaman/LizardfolkShaman (13).webp",
      "Lizardfolk Shaman/LizardfolkShaman (17).webp",
      "Lizardfolk Shaman/LizardfolkShaman (21).webp"
    ]
  },
  {
    "name": "Mage",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 40,
    "ac": 12,
    "cr": "6",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Mage/MageDragonborn (1).webp",
      "Mage/MageElfFemale (1).webp",
      "Mage/MageGnomeFemale (10).webp",
      "Mage/MageHalflingMale (3).webp",
      "Mage/MageHalfOrcMale (12).webp",
      "Mage/MageHumanMale (11).webp"
    ]
  },
  {
    "name": "Magma Mephit",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Elemental",
    "hp": 22,
    "ac": 11,
    "cr": "1/2",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Magma Mephit/MagmaMephit (1).webp",
      "Magma Mephit/MagmaMephit (4).webp",
      "Magma Mephit/MagmaMephit (7).webp",
      "Magma Mephit/MagmaMephit (10).webp",
      "Magma Mephit/MagmaMephit (13).webp",
      "Magma Mephit/MagmaMephit (16).webp"
    ]
  },
  {
    "name": "Magmin",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Elemental",
    "hp": 9,
    "ac": 14,
    "cr": "1/2",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Magmin/Magmin (1).webp",
      "Magmin/Magmin (4).webp",
      "Magmin/Magmin (7).webp",
      "Magmin/Magmin (10).webp",
      "Magmin/Magmin (13).webp",
      "Magmin/Magmin (16).webp"
    ]
  },
  {
    "name": "Mammoth",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 126,
    "ac": 13,
    "cr": "6",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Mammoth/Mammoth (1).webp",
      "Mammoth/Mammoth (4).webp",
      "Mammoth/Mammoth (7).webp",
      "Mammoth/Mammoth (10).webp",
      "Mammoth/Mammoth (13).webp",
      "Mammoth/Mammoth (16).webp"
    ]
  },
  {
    "name": "Manes",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Fiend",
    "hp": 9,
    "ac": 9,
    "cr": "1/8",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Manes/Manes (1).webp",
      "Manes/Manes (5).webp",
      "Manes/Manes (9).webp",
      "Manes/Manes (13).webp",
      "Manes/Manes (17).webp",
      "Manes/Manes (21).webp"
    ]
  },
  {
    "name": "Manticore",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 68,
    "ac": 14,
    "cr": "3",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Manticore/Manticore (1).webp",
      "Manticore/Manticore (4).webp",
      "Manticore/Manticore (7).webp",
      "Manticore/Manticore (10).webp",
      "Manticore/Manticore (13).webp",
      "Manticore/Manticore (16).webp"
    ]
  },
  {
    "name": "Mastiff",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 5,
    "ac": 12,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Mastiff/Mastiff (1).webp",
      "Mastiff/Mastiff (4).webp",
      "Mastiff/Mastiff (7).webp",
      "Mastiff/Mastiff (10).webp",
      "Mastiff/Mastiff (13).webp",
      "Mastiff/Mastiff (16).webp"
    ]
  },
  {
    "name": "Medusa",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 127,
    "ac": 15,
    "cr": "6",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Medusa/MedusaFemale (1).webp",
      "Medusa/MedusaFemale (8).webp",
      "Medusa/MedusaFemale (15).webp",
      "Medusa/MedusaFemale (22).webp",
      "Medusa/MedusaMale (6).webp",
      "Medusa/MedusaMale (13).webp"
    ]
  },
  {
    "name": "Merfolk",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 11,
    "ac": 11,
    "cr": "1/8",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Merfolk/MerfolkFemale (1).webp",
      "Merfolk/MerfolkFemale (5).webp",
      "Merfolk/MerfolkFemale (9).webp",
      "Merfolk/MerfolkFemale (13).webp",
      "Merfolk/MerfolkMale (3).webp",
      "Merfolk/MerfolkMale (7).webp"
    ]
  },
  {
    "name": "Merrow",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 45,
    "ac": 13,
    "cr": "2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Merrow/Merrow (1).webp",
      "Merrow/Merrow (4).webp",
      "Merrow/Merrow (7).webp",
      "Merrow/Merrow (10).webp",
      "Merrow/Merrow (13).webp",
      "Merrow/Merrow (16).webp"
    ]
  },
  {
    "name": "Mezzoloth",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 75,
    "ac": 18,
    "cr": "5",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Mezzoloth/Mezzoloth (1).webp",
      "Mezzoloth/Mezzoloth (6).webp",
      "Mezzoloth/Mezzoloth (11).webp",
      "Mezzoloth/Mezzoloth (16).webp",
      "Mezzoloth/Mezzoloth (21).webp",
      "Mezzoloth/Mezzoloth (26).webp"
    ]
  },
  {
    "name": "Mimic",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 58,
    "ac": 12,
    "cr": "2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Mimic/MimicAltar (1).webp",
      "Mimic/MimicBackpack (5).webp",
      "Mimic/MimicBag (3).webp",
      "Mimic/MimicChair (1).webp",
      "Mimic/MimicChest (5).webp",
      "Mimic/MimicShelf (1).webp"
    ]
  },
  {
    "name": "Mindflayer",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Aberration",
    "hp": 71,
    "ac": 15,
    "cr": "7",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Mindflayer/Mindflayer (1).webp",
      "Mindflayer/Mindflayer (4).webp",
      "Mindflayer/Mindflayer (7).webp",
      "Mindflayer/Mindflayer (10).webp",
      "Mindflayer/Mindflayer (13).webp",
      "Mindflayer/Mindflayer (16).webp"
    ]
  },
  {
    "name": "Mindflayer Arcanist",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Aberration",
    "hp": 71,
    "ac": 15,
    "cr": "8",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Mindflayer Arcanist/MindflayerArcanist (1).webp",
      "Mindflayer Arcanist/MindflayerArcanist (4).webp",
      "Mindflayer Arcanist/MindflayerArcanist (7).webp",
      "Mindflayer Arcanist/MindflayerArcanist (10).webp",
      "Mindflayer Arcanist/MindflayerArcanist (13).webp",
      "Mindflayer Arcanist/MindflayerArcanist (16).webp"
    ]
  },
  {
    "name": "Minotaur",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 76,
    "ac": 14,
    "cr": "3",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Minotaur/MinotaurFemale (1).webp",
      "Minotaur/MinotaurFemale (5).webp",
      "Minotaur/MinotaurMale (2).webp",
      "Minotaur/MinotaurMale (6).webp",
      "Minotaur/MinotaurMale (10).webp",
      "Minotaur/MinotaurMale (14).webp"
    ]
  },
  {
    "name": "Minotaur Skeleton",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Undead",
    "hp": 67,
    "ac": 12,
    "cr": "2",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Minotaur Skeleton/MinotaurSkeleton (1).webp",
      "Minotaur Skeleton/MinotaurSkeleton (4).webp",
      "Minotaur Skeleton/MinotaurSkeleton (7).webp",
      "Minotaur Skeleton/MinotaurSkeleton (10).webp",
      "Minotaur Skeleton/MinotaurSkeleton (13).webp",
      "Minotaur Skeleton/MinotaurSkeleton (16).webp"
    ]
  },
  {
    "name": "Monodrone",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Construct",
    "hp": 5,
    "ac": 15,
    "cr": "1/8",
    "color": "#94A3B8",
    "srd": false,
    "variants": [
      "Monodrone/Monodrone (1).webp",
      "Monodrone/Monodrone (4).webp",
      "Monodrone/Monodrone (7).webp",
      "Monodrone/Monodrone (10).webp",
      "Monodrone/Monodrone (13).webp",
      "Monodrone/Monodrone (16).webp"
    ]
  },
  {
    "name": "Mud Mephit",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Elemental",
    "hp": 27,
    "ac": 11,
    "cr": "1/4",
    "color": "#38BDF8",
    "srd": false,
    "variants": [
      "Mud Mephit/MudMephit (1).webp",
      "Mud Mephit/MudMephit (4).webp",
      "Mud Mephit/MudMephit (7).webp",
      "Mud Mephit/MudMephit (10).webp",
      "Mud Mephit/MudMephit (13).webp",
      "Mud Mephit/MudMephit (16).webp"
    ]
  },
  {
    "name": "Mule",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 11,
    "ac": 10,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Mule/Mule (1).webp",
      "Mule/Mule (5).webp",
      "Mule/Mule (9).webp",
      "Mule/Mule (13).webp",
      "Mule/Mule (17).webp",
      "Mule/Mule (21).webp"
    ]
  },
  {
    "name": "Mummy",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 58,
    "ac": 11,
    "cr": "3",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Mummy/Mummy (1).webp",
      "Mummy/Mummy (5).webp",
      "Mummy/Mummy (9).webp",
      "Mummy/Mummy (13).webp",
      "Mummy/Mummy (17).webp",
      "Mummy/Mummy (21).webp"
    ]
  },
  {
    "name": "Myconid Adult",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Plant",
    "hp": 22,
    "ac": 12,
    "cr": "1/2",
    "color": "#22C55E",
    "srd": false,
    "variants": [
      "Myconid Adult/MyconidAdult (1).webp",
      "Myconid Adult/MyconidAdult (5).webp",
      "Myconid Adult/MyconidAdult (9).webp",
      "Myconid Adult/MyconidAdult (13).webp",
      "Myconid Adult/MyconidAdult (17).webp",
      "Myconid Adult/MyconidAdult (21).webp"
    ]
  },
  {
    "name": "Myconid Sovereign",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Plant",
    "hp": 60,
    "ac": 13,
    "cr": "2",
    "color": "#22C55E",
    "srd": false,
    "variants": [
      "Myconid Sovereign/MyconidSovereign (1).webp",
      "Myconid Sovereign/MyconidSovereign (4).webp",
      "Myconid Sovereign/MyconidSovereign (7).webp",
      "Myconid Sovereign/MyconidSovereign (10).webp",
      "Myconid Sovereign/MyconidSovereign (13).webp",
      "Myconid Sovereign/MyconidSovereign (16).webp"
    ]
  },
  {
    "name": "Myconid Sprout",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Plant",
    "hp": 7,
    "ac": 10,
    "cr": "0",
    "color": "#22C55E",
    "srd": false,
    "variants": [
      "Myconid Sprout/MyconidSprout (1).webp",
      "Myconid Sprout/MyconidSprout (5).webp",
      "Myconid Sprout/MyconidSprout (9).webp",
      "Myconid Sprout/MyconidSprout (13).webp",
      "Myconid Sprout/MyconidSprout (17).webp",
      "Myconid Sprout/MyconidSprout (21).webp"
    ]
  },
  {
    "name": "Needle Blight",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Plant",
    "hp": 11,
    "ac": 12,
    "cr": "1/4",
    "color": "#22C55E",
    "srd": false,
    "variants": [
      "Needle Blight/Needle Blight (1).webp",
      "Needle Blight/Needle Blight (11).webp",
      "Needle Blight/Needle Blight (21).webp",
      "Needle Blight/Needle Blight (31).webp",
      "Needle Blight/Needle Blight (41).webp",
      "Needle Blight/Needle Blight (51).webp"
    ]
  },
  {
    "name": "Night Hag",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 112,
    "ac": 17,
    "cr": "5",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Night Hag/NightHag (1).webp",
      "Night Hag/NightHagFire (1).webp",
      "Night Hag/NightHagFire (6).webp",
      "Night Hag/NightHagFire (11).webp",
      "Night Hag/NightHagThrone (2).webp",
      "Night Hag/NightHagThrone (7).webp"
    ]
  },
  {
    "name": "Nightmare",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Fiend",
    "hp": 68,
    "ac": 13,
    "cr": "3",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Nightmare/Nightmare (1).webp",
      "Nightmare/Nightmare (5).webp",
      "Nightmare/Nightmare (9).webp",
      "Nightmare/Nightmare (13).webp",
      "Nightmare/Nightmare (17).webp",
      "Nightmare/Nightmare (21).webp"
    ]
  },
  {
    "name": "Noble",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 9,
    "ac": 15,
    "cr": "1/8",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Noble/NobleDragonborn (1).webp",
      "Noble/NobleElfFemale (8).webp",
      "Noble/NobleGnomeMale (8).webp",
      "Noble/NobleHalflingFemale (10).webp",
      "Noble/NobleHalfOrcMale (5).webp",
      "Noble/NobleHumanMale (7).webp"
    ]
  },
  {
    "name": "Nothic",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Aberration",
    "hp": 45,
    "ac": 15,
    "cr": "2",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Nothic/Nothic (1).webp",
      "Nothic/Nothic (4).webp",
      "Nothic/Nothic (7).webp",
      "Nothic/Nothic (10).webp",
      "Nothic/Nothic (13).webp",
      "Nothic/Nothic (16).webp"
    ]
  },
  {
    "name": "Nycaloth",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Fiend",
    "hp": 123,
    "ac": 18,
    "cr": "9",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Nycaloth/Nycaloth (1).webp",
      "Nycaloth/Nycaloth (4).webp",
      "Nycaloth/Nycaloth (7).webp",
      "Nycaloth/Nycaloth (10).webp",
      "Nycaloth/Nycaloth (13).webp",
      "Nycaloth/Nycaloth (16).webp"
    ]
  },
  {
    "name": "Ochre Jelly",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Ooze",
    "hp": 45,
    "ac": 8,
    "cr": "2",
    "color": "#84CC16",
    "srd": true,
    "variants": [
      "Ochre Jelly/OchreJelly (1).webp",
      "Ochre Jelly/OchreJelly (6).webp",
      "Ochre Jelly/OchreJelly (11).webp",
      "Ochre Jelly/OchreJelly (16).webp",
      "Ochre Jelly/OchreJelly (21).webp",
      "Ochre Jelly/OchreJelly (26).webp"
    ]
  },
  {
    "name": "Octopus",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Beast",
    "hp": 3,
    "ac": 12,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Octopus/Octopus (1).webp",
      "Octopus/Octopus (4).webp",
      "Octopus/Octopus (7).webp",
      "Octopus/Octopus (10).webp",
      "Octopus/Octopus (13).webp",
      "Octopus/Octopus (16).webp"
    ]
  },
  {
    "name": "Ogre",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Giant",
    "hp": 59,
    "ac": 11,
    "cr": "2",
    "color": "#FB923C",
    "srd": true,
    "variants": [
      "Ogre/Ogre (1).webp",
      "Ogre/Ogre (7).webp",
      "Ogre/Ogre (13).webp",
      "Ogre/Ogre (19).webp",
      "Ogre/Ogre (25).webp",
      "Ogre/Ogre (31).webp"
    ]
  },
  {
    "name": "Ogre Zombie",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Undead",
    "hp": 85,
    "ac": 8,
    "cr": "2",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Ogre Zombie/OgreZombie (1).webp",
      "Ogre Zombie/OgreZombie (5).webp",
      "Ogre Zombie/OgreZombie (9).webp",
      "Ogre Zombie/OgreZombie (13).webp",
      "Ogre Zombie/OgreZombie (17).webp",
      "Ogre Zombie/OgreZombie (21).webp"
    ]
  },
  {
    "name": "Oni",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Giant",
    "hp": 110,
    "ac": 16,
    "cr": "7",
    "color": "#FB923C",
    "srd": true,
    "variants": [
      "Oni/Oni (1).webp",
      "Oni/Oni (5).webp",
      "Oni/Oni (9).webp",
      "Oni/Oni (13).webp",
      "Oni/Oni (17).webp",
      "Oni/Oni (21).webp"
    ]
  },
  {
    "name": "Orc",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 15,
    "ac": 13,
    "cr": "1/2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Orc/OrcArcticAxe (1).webp",
      "Orc/OrcForestAxe (5).webp",
      "Orc/OrcMountainAxe (6).webp",
      "Orc/OrcMountainJavelin (4).webp",
      "Orc/OrcSwampAxe (2).webp",
      "Orc/OrcUnderdarkAxe (1).webp"
    ]
  },
  {
    "name": "Orc Eye of Gruumsh",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 45,
    "ac": 16,
    "cr": "2",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Orc Eye of Gruumsh/OrcEyeOfGruumsh (1).webp",
      "Orc Eye of Gruumsh/OrcEyeOfGruumsh (7).webp",
      "Orc Eye of Gruumsh/OrcEyeOfGruumsh (13).webp",
      "Orc Eye of Gruumsh/OrcEyeOfGruumsh (19).webp",
      "Orc Eye of Gruumsh/OrcEyeOfGruumsh (25).webp",
      "Orc Eye of Gruumsh/OrcEyeOfGruumsh (31).webp"
    ]
  },
  {
    "name": "Orc War Chief",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 93,
    "ac": 16,
    "cr": "4",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Orc War Chief/OrcWarchief (1).webp",
      "Orc War Chief/OrcWarchief (5).webp",
      "Orc War Chief/OrcWarchief (9).webp",
      "Orc War Chief/OrcWarchief (13).webp",
      "Orc War Chief/OrcWarchief (17).webp",
      "Orc War Chief/OrcWarchief (21).webp"
    ]
  },
  {
    "name": "Orog",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 42,
    "ac": 18,
    "cr": "2",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Orog/Orog (1).webp",
      "Orog/Orog (5).webp",
      "Orog/Orog (9).webp",
      "Orog/Orog (13).webp",
      "Orog/Orog (17).webp",
      "Orog/Orog (21).webp"
    ]
  },
  {
    "name": "Owl",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 11,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Owl/Owl (1).webp",
      "Owl/Owl (5).webp",
      "Owl/Owl (9).webp",
      "Owl/Owl (13).webp",
      "Owl/Owl (17).webp",
      "Owl/Owl (21).webp"
    ]
  },
  {
    "name": "Owlbear",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 59,
    "ac": 13,
    "cr": "3",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Owlbear/Owlbear (1).webp",
      "Owlbear/Owlbear (5).webp",
      "Owlbear/Owlbear (9).webp",
      "Owlbear/Owlbear (13).webp",
      "Owlbear/Owlbear (17).webp",
      "Owlbear/Owlbear (21).webp"
    ]
  },
  {
    "name": "Panther",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 13,
    "ac": 12,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Panther/Panther (1).webp",
      "Panther/Panther (4).webp",
      "Panther/Panther (7).webp",
      "Panther/Panther (10).webp",
      "Panther/Panther (13).webp",
      "Panther/Panther (16).webp"
    ]
  },
  {
    "name": "Pegasus",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Celestial",
    "hp": 59,
    "ac": 12,
    "cr": "2",
    "color": "#FACC15",
    "srd": true,
    "variants": [
      "Pegasus/PegasusForest (1).webp",
      "Pegasus/PegasusForest (5).webp",
      "Pegasus/PegasusForest (9).webp",
      "Pegasus/PegasusForest (13).webp",
      "Pegasus/PegasusForest (17).webp",
      "Pegasus/PegasusSky (3).webp"
    ]
  },
  {
    "name": "Pentadrone",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Construct",
    "hp": 32,
    "ac": 16,
    "cr": "2",
    "color": "#94A3B8",
    "srd": false,
    "variants": [
      "Pentadrone/Pentadrone (1).webp",
      "Pentadrone/Pentadrone (4).webp",
      "Pentadrone/Pentadrone (7).webp",
      "Pentadrone/Pentadrone (10).webp",
      "Pentadrone/Pentadrone (13).webp",
      "Pentadrone/Pentadrone (16).webp"
    ]
  },
  {
    "name": "Peryton",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 33,
    "ac": 13,
    "cr": "2",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Peryton/PerytonCoastal (1).webp",
      "Peryton/PerytonCoastal (5).webp",
      "Peryton/PerytonCoastal (9).webp",
      "Peryton/PerytonMountains (3).webp",
      "Peryton/PerytonMountains (7).webp",
      "Peryton/PerytonMountains (11).webp"
    ]
  },
  {
    "name": "Phase Spider",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 32,
    "ac": 13,
    "cr": "3",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Phase Spider/PhaseSpiderForest (1).webp",
      "Phase Spider/PhaseSpiderForest (4).webp",
      "Phase Spider/PhaseSpiderForest (7).webp",
      "Phase Spider/PhaseSpiderUrban (3).webp",
      "Phase Spider/PhaseSpiderUrban (6).webp",
      "Phase Spider/PhaseSpiderUrban (9).webp"
    ]
  },
  {
    "name": "Piercer",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 22,
    "ac": 15,
    "cr": "1/2",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Piercer/Piercer (1).webp",
      "Piercer/Piercer (2).webp",
      "Piercer/Piercer (3).webp",
      "Piercer/Piercer (4).webp",
      "Piercer/Piercer (5).webp",
      "Piercer/Piercer (6).webp"
    ]
  },
  {
    "name": "Pixie",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Fey",
    "hp": 1,
    "ac": 15,
    "cr": "1/4",
    "color": "#22C55E",
    "srd": false,
    "variants": [
      "Pixie/PixieFemale (1).webp",
      "Pixie/PixieFemale (4).webp",
      "Pixie/PixieFemale (7).webp",
      "Pixie/PixieFemale (10).webp",
      "Pixie/PixieFemale (13).webp",
      "Pixie/PixieMale (1).webp"
    ]
  },
  {
    "name": "Plesiosaurus",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 68,
    "ac": 13,
    "cr": "2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Plesiosaurus/Plesiosaurus (1).webp",
      "Plesiosaurus/Plesiosaurus (4).webp",
      "Plesiosaurus/Plesiosaurus (7).webp",
      "Plesiosaurus/Plesiosaurus (10).webp",
      "Plesiosaurus/Plesiosaurus (13).webp",
      "Plesiosaurus/Plesiosaurus (16).webp"
    ]
  },
  {
    "name": "Poisonous Snake",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 2,
    "ac": 13,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Poisonous Snake/PoisonousSnakeDesert (1).webp",
      "Poisonous Snake/PoisonousSnakeDesert (5).webp",
      "Poisonous Snake/PoisonousSnakeDesert (9).webp",
      "Poisonous Snake/PoisonousSnakeSwamp (4).webp",
      "Poisonous Snake/PoisonousSnakeSwamp (8).webp",
      "Poisonous Snake/PoisonousSnakeUnderdark (4).webp"
    ]
  },
  {
    "name": "Polar Bear",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 42,
    "ac": 12,
    "cr": "2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Polar Bear/PolarBear (1).webp",
      "Polar Bear/PolarBear (6).webp",
      "Polar Bear/PolarBear (11).webp",
      "Polar Bear/PolarBear (16).webp",
      "Polar Bear/PolarBear (21).webp",
      "Polar Bear/PolarBear (26).webp"
    ]
  },
  {
    "name": "Poltergeist",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 22,
    "ac": 12,
    "cr": "2",
    "color": "#A855F7",
    "srd": false,
    "variants": [
      "Poltergeist/Poltergeist (1).webp",
      "Poltergeist/Poltergeist (5).webp",
      "Poltergeist/Poltergeist (9).webp",
      "Poltergeist/Poltergeist (13).webp",
      "Poltergeist/Poltergeist (17).webp",
      "Poltergeist/Poltergeist (21).webp"
    ]
  },
  {
    "name": "Pony",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 11,
    "ac": 10,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Pony/Pony (1).webp",
      "Pony/Pony (4).webp",
      "Pony/Pony (7).webp",
      "Pony/Pony (10).webp",
      "Pony/Pony (13).webp",
      "Pony/Pony (16).webp"
    ]
  },
  {
    "name": "Priest",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 27,
    "ac": 13,
    "cr": "2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Priest/PriestDarkDwarfFemale (1).webp",
      "Priest/PriestDarkHalfOrcMale (3).webp",
      "Priest/PriestLightDwarfFemale (3).webp",
      "Priest/PriestLightHalfOrcFemale (7).webp",
      "Priest/PriestNatureGnomeFemale (9).webp",
      "Priest/PriestWarHalfOrcFemale (2).webp"
    ]
  },
  {
    "name": "Pseudodragon",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Dragon",
    "hp": 7,
    "ac": 13,
    "cr": "1/4",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Pseudodragon/PseudodragonCoastal (1).webp",
      "Pseudodragon/PseudodragonCoastal (4).webp",
      "Pseudodragon/PseudodragonDesert (3).webp",
      "Pseudodragon/PseudodragonFamiliar (2).webp",
      "Pseudodragon/PseudodragonFamiliar (5).webp",
      "Pseudodragon/PseudodragonForest (2).webp"
    ]
  },
  {
    "name": "Pteranodon",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 13,
    "ac": 13,
    "cr": "1/4",
    "color": "#10B981",
    "srd": false,
    "variants": [
      "Pteranodon/Pteranodon (1).webp",
      "Pteranodon/Pteranodon (4).webp",
      "Pteranodon/Pteranodon (7).webp",
      "Pteranodon/Pteranodon (10).webp",
      "Pteranodon/Pteranodon (13).webp",
      "Pteranodon/Pteranodon (16).webp"
    ]
  },
  {
    "name": "Quadrone",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Construct",
    "hp": 22,
    "ac": 16,
    "cr": "1",
    "color": "#94A3B8",
    "srd": false,
    "variants": [
      "Quadrone/Quadrone (1).webp",
      "Quadrone/Quadrone (4).webp",
      "Quadrone/Quadrone (7).webp",
      "Quadrone/Quadrone (10).webp",
      "Quadrone/Quadrone (13).webp",
      "Quadrone/Quadrone (16).webp"
    ]
  },
  {
    "name": "Quaggoth",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 45,
    "ac": 13,
    "cr": "2",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Quaggoth/Quaggoth (1).webp",
      "Quaggoth/Quaggoth (4).webp",
      "Quaggoth/Quaggoth (7).webp",
      "Quaggoth/Quaggoth (10).webp",
      "Quaggoth/Quaggoth (13).webp",
      "Quaggoth/Quaggoth (16).webp"
    ]
  },
  {
    "name": "Quaggoth Thonot",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 45,
    "ac": 13,
    "cr": "3",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Quaggoth Thonot/QuaggothThonot (1).webp",
      "Quaggoth Thonot/QuaggothThonot (3).webp",
      "Quaggoth Thonot/QuaggothThonot (5).webp",
      "Quaggoth Thonot/QuaggothThonot (7).webp",
      "Quaggoth Thonot/QuaggothThonot (9).webp",
      "Quaggoth Thonot/QuaggothThonot (11).webp"
    ]
  },
  {
    "name": "Quasit",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Fiend (demon",
    "hp": 7,
    "ac": 13,
    "cr": "1",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Quasit/Quasit (1).webp",
      "Quasit/Quasit (4).webp",
      "Quasit/Quasit (7).webp",
      "Quasit/Quasit (10).webp",
      "Quasit/Quasit (13).webp",
      "Quasit/Quasit (16).webp"
    ]
  },
  {
    "name": "Quipper",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 13,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Quipper/Quipper (1).webp",
      "Quipper/Quipper (4).webp",
      "Quipper/Quipper (7).webp",
      "Quipper/Quipper (10).webp",
      "Quipper/Quipper (13).webp",
      "Quipper/Quipper (16).webp"
    ]
  },
  {
    "name": "Rat",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 10,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Rat/RatSwamp (1).webp",
      "Rat/RatSwamp (6).webp",
      "Rat/RatSwamp (11).webp",
      "Rat/RatUrban (5).webp",
      "Rat/RatUrban (10).webp",
      "Rat/RatUrban (15).webp"
    ]
  },
  {
    "name": "Raven",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 12,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Raven/RavenForest (1).webp",
      "Raven/RavenForest (4).webp",
      "Raven/RavenForest (7).webp",
      "Raven/RavenForest (10).webp",
      "Raven/RavenUrban (2).webp",
      "Raven/RavenUrban (5).webp"
    ]
  },
  {
    "name": "Red Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 75,
    "ac": 17,
    "cr": "4",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Red Dragon Wyrmling/RedDragonWyrmling (1).webp",
      "Red Dragon Wyrmling/RedDragonWyrmling (4).webp",
      "Red Dragon Wyrmling/RedDragonWyrmling (7).webp",
      "Red Dragon Wyrmling/RedDragonWyrmling (10).webp",
      "Red Dragon Wyrmling/RedDragonWyrmling (13).webp",
      "Red Dragon Wyrmling/RedDragonWyrmling (16).webp"
    ]
  },
  {
    "name": "Red Slaad",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Aberration",
    "hp": 93,
    "ac": 14,
    "cr": "5",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Red Slaad/RedSlaad (1).webp",
      "Red Slaad/RedSlaad (4).webp",
      "Red Slaad/RedSlaad (7).webp",
      "Red Slaad/RedSlaad (10).webp",
      "Red Slaad/RedSlaad (13).webp",
      "Red Slaad/RedSlaad (16).webp"
    ]
  },
  {
    "name": "Reef Shark",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 22,
    "ac": 12,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Reef Shark/ReefShark (1).webp",
      "Reef Shark/ReefShark (5).webp",
      "Reef Shark/ReefShark (9).webp",
      "Reef Shark/ReefShark (13).webp",
      "Reef Shark/ReefShark (17).webp",
      "Reef Shark/ReefShark (21).webp"
    ]
  },
  {
    "name": "Revenant",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 136,
    "ac": 13,
    "cr": "5",
    "color": "#A855F7",
    "srd": false,
    "variants": [
      "Revenant/RevenantDragonborn (1).webp",
      "Revenant/RevenantDwarfMale (1).webp",
      "Revenant/RevenantHalfingMale (2).webp",
      "Revenant/RevenantHumanFemale (3).webp",
      "Revenant/RevenantHumanMale (5).webp",
      "Revenant/RevenantHumanMale (11).webp"
    ]
  },
  {
    "name": "Rhinoceros",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 45,
    "ac": 11,
    "cr": "2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Rhinoceros/Rhinoceros (1).webp",
      "Rhinoceros/Rhinoceros (4).webp",
      "Rhinoceros/Rhinoceros (7).webp",
      "Rhinoceros/Rhinoceros (10).webp",
      "Rhinoceros/Rhinoceros (13).webp",
      "Rhinoceros/Rhinoceros (16).webp"
    ]
  },
  {
    "name": "Riding Horse",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 13,
    "ac": 10,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Riding Horse/RidingHorse (1).webp",
      "Riding Horse/RidingHorse (4).webp",
      "Riding Horse/RidingHorse (7).webp",
      "Riding Horse/RidingHorse (10).webp",
      "Riding Horse/RidingHorse (13).webp",
      "Riding Horse/RidingHorse (16).webp"
    ]
  },
  {
    "name": "Roper",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 93,
    "ac": 20,
    "cr": "5",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Roper/Roper (1).webp",
      "Roper/Roper (3).webp",
      "Roper/Roper (5).webp",
      "Roper/Roper (7).webp",
      "Roper/Roper (9).webp",
      "Roper/Roper (11).webp"
    ]
  },
  {
    "name": "Rug of Smothering",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Construct",
    "hp": 33,
    "ac": 12,
    "cr": "2",
    "color": "#94A3B8",
    "srd": true,
    "variants": [
      "Rug of Smothering/RugOfSmothering (1).webp",
      "Rug of Smothering/RugOfSmothering (3).webp",
      "Rug of Smothering/RugOfSmothering (5).webp",
      "Rug of Smothering/RugOfSmothering (7).webp",
      "Rug of Smothering/RugOfSmothering (9).webp",
      "Rug of Smothering/RugOfSmothering (11).webp"
    ]
  },
  {
    "name": "Rust Monster",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 27,
    "ac": 14,
    "cr": "1/2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Rust Monster/RustMonster (1).webp",
      "Rust Monster/RustMonster (2).webp",
      "Rust Monster/RustMonster (3).webp",
      "Rust Monster/RustMonster (4).webp",
      "Rust Monster/RustMonster (5).webp",
      "Rust Monster/RustMonster (6).webp"
    ]
  },
  {
    "name": "Saber-Toothed Tiger",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 52,
    "ac": 12,
    "cr": "2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Saber-Toothed Tiger/SaberToothedTigerArctic (1).webp",
      "Saber-Toothed Tiger/SaberToothedTigerArctic (4).webp",
      "Saber-Toothed Tiger/SaberToothedTigerArctic (7).webp",
      "Saber-Toothed Tiger/SaberToothedTigerArctic (10).webp",
      "Saber-Toothed Tiger/SaberToothedTigerMountains (2).webp",
      "Saber-Toothed Tiger/SaberToothedTigerMountains (5).webp"
    ]
  },
  {
    "name": "Sahuagin",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 22,
    "ac": 12,
    "cr": "1/2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Sahuagin/Sahuagin (1).webp",
      "Sahuagin/Sahuagin (5).webp",
      "Sahuagin/Sahuagin (9).webp",
      "Sahuagin/Sahuagin (13).webp",
      "Sahuagin/Sahuagin (17).webp",
      "Sahuagin/Sahuagin (21).webp"
    ]
  },
  {
    "name": "Sahuagin Baron",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Humanoid",
    "hp": 76,
    "ac": 16,
    "cr": "5",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Sahuagin Baron/SahuaginBaron (1).webp",
      "Sahuagin Baron/SahuaginBaron (4).webp",
      "Sahuagin Baron/SahuaginBaron (7).webp",
      "Sahuagin Baron/SahuaginBaron (10).webp",
      "Sahuagin Baron/SahuaginBaron (13).webp",
      "Sahuagin Baron/SahuaginBaron (16).webp"
    ]
  },
  {
    "name": "Sahuagin Priestess",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 33,
    "ac": 12,
    "cr": "2",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Sahuagin Priestess/SahuaginPriestess (1).webp",
      "Sahuagin Priestess/SahuaginPriestess (4).webp",
      "Sahuagin Priestess/SahuaginPriestess (7).webp",
      "Sahuagin Priestess/SahuaginPriestess (10).webp",
      "Sahuagin Priestess/SahuaginPriestess (13).webp",
      "Sahuagin Priestess/SahuaginPriestess (16).webp"
    ]
  },
  {
    "name": "Salamander",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Elemental",
    "hp": 90,
    "ac": 15,
    "cr": "5",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Salamander/Salamander (1).webp",
      "Salamander/Salamander (4).webp",
      "Salamander/Salamander (7).webp",
      "Salamander/Salamander (10).webp",
      "Salamander/Salamander (13).webp",
      "Salamander/Salamander (16).webp"
    ]
  },
  {
    "name": "Satyr",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fey",
    "hp": 31,
    "ac": 14,
    "cr": "1/2",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Satyr/Satyr (1).webp",
      "Satyr/Satyr (5).webp",
      "Satyr/Satyr (9).webp",
      "Satyr/Satyr (13).webp",
      "Satyr/Satyr (17).webp",
      "Satyr/Satyr (21).webp"
    ]
  },
  {
    "name": "Scarecrow",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Construct",
    "hp": 36,
    "ac": 11,
    "cr": "1",
    "color": "#94A3B8",
    "srd": false,
    "variants": [
      "Scarecrow/Scarecrow (1).webp",
      "Scarecrow/Scarecrow (6).webp",
      "Scarecrow/Scarecrow (11).webp",
      "Scarecrow/Scarecrow (16).webp",
      "Scarecrow/Scarecrow (21).webp",
      "Scarecrow/Scarecrow (26).webp"
    ]
  },
  {
    "name": "Scorpion",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 11,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Scorpion/Scorpion (1).webp",
      "Scorpion/Scorpion (4).webp",
      "Scorpion/Scorpion (7).webp",
      "Scorpion/Scorpion (10).webp",
      "Scorpion/Scorpion (13).webp",
      "Scorpion/Scorpion (16).webp"
    ]
  },
  {
    "name": "Scout",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 16,
    "ac": 13,
    "cr": "1/2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Scout/ScoutDragonbornArctic (1).webp",
      "Scout/ScoutDwarfMaleForest (5).webp",
      "Scout/ScoutGnomeFemaleGrasland (8).webp",
      "Scout/ScoutHalfElfMaleUnderdark (3).webp",
      "Scout/ScoutHalfOrcMaleForest (1).webp",
      "Scout/ScoutHumanMaleForest (1).webp"
    ]
  },
  {
    "name": "Sea Hag",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fey",
    "hp": 52,
    "ac": 14,
    "cr": "2",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Sea Hag/SeaHag (1).webp",
      "Sea Hag/SeaHag (6).webp",
      "Sea Hag/SeaHag (11).webp",
      "Sea Hag/SeaHag (16).webp",
      "Sea Hag/SeaHag (21).webp",
      "Sea Hag/SeaHag (26).webp"
    ]
  },
  {
    "name": "Sea Horse",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 11,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Sea Horse/SeaHorse (1).webp",
      "Sea Horse/SeaHorse (4).webp",
      "Sea Horse/SeaHorse (7).webp",
      "Sea Horse/SeaHorse (10).webp",
      "Sea Horse/SeaHorse (13).webp",
      "Sea Horse/SeaHorse (16).webp"
    ]
  },
  {
    "name": "Shadow",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 16,
    "ac": 12,
    "cr": "1/2",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Shadow/Shadow (1).webp",
      "Shadow/Shadow (4).webp",
      "Shadow/Shadow (7).webp",
      "Shadow/Shadow (10).webp",
      "Shadow/Shadow (13).webp",
      "Shadow/Shadow (16).webp"
    ]
  },
  {
    "name": "Shadow Demon",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 66,
    "ac": 13,
    "cr": "4",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Shadow Demon/ShadowDemon (1).webp",
      "Shadow Demon/ShadowDemon (4).webp",
      "Shadow Demon/ShadowDemon (7).webp",
      "Shadow Demon/ShadowDemon (10).webp",
      "Shadow Demon/ShadowDemon (13).webp",
      "Shadow Demon/ShadowDemon (16).webp"
    ]
  },
  {
    "name": "Shambling Mound",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Plant",
    "hp": 136,
    "ac": 15,
    "cr": "5",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Shambling Mound/ShamblingMound (1).webp",
      "Shambling Mound/ShamblingMound (5).webp",
      "Shambling Mound/ShamblingMound (9).webp",
      "Shambling Mound/ShamblingMound (13).webp",
      "Shambling Mound/ShamblingMound (17).webp",
      "Shambling Mound/ShamblingMound (21).webp"
    ]
  },
  {
    "name": "Shield Guardian",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Construct",
    "hp": 142,
    "ac": 17,
    "cr": "7",
    "color": "#94A3B8",
    "srd": true,
    "variants": [
      "Shield Guardian/ShieldGuardian (1).webp",
      "Shield Guardian/ShieldGuardian (4).webp",
      "Shield Guardian/ShieldGuardian (7).webp",
      "Shield Guardian/ShieldGuardian (10).webp",
      "Shield Guardian/ShieldGuardian (13).webp",
      "Shield Guardian/ShieldGuardian (16).webp"
    ]
  },
  {
    "name": "Shrieker",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Plant",
    "hp": 13,
    "ac": 5,
    "cr": "0",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Shrieker/Shrieker (1).webp",
      "Shrieker/Shrieker (5).webp",
      "Shrieker/Shrieker (9).webp",
      "Shrieker/Shrieker (13).webp",
      "Shrieker/Shrieker (17).webp",
      "Shrieker/Shrieker (21).webp"
    ]
  },
  {
    "name": "Silver Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 45,
    "ac": 17,
    "cr": "2",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Silver Dragon Wyrmling/SilverDragonWyrmling (1).webp",
      "Silver Dragon Wyrmling/SilverDragonWyrmling (3).webp",
      "Silver Dragon Wyrmling/SilverDragonWyrmling (5).webp",
      "Silver Dragon Wyrmling/SilverDragonWyrmling (7).webp",
      "Silver Dragon Wyrmling/SilverDragonWyrmling (9).webp",
      "Silver Dragon Wyrmling/SilverDragonWyrmling (11).webp"
    ]
  },
  {
    "name": "Skeleton",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 13,
    "ac": 13,
    "cr": "1/4",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Skeleton/SkeletonBow (1).webp",
      "Skeleton/SkeletonDragonbornSword (3).webp",
      "Skeleton/SkeletonDwarfSword (12).webp",
      "Skeleton/SkeletonSword (8).webp",
      "Skeleton/SkeletonSword (28).webp",
      "Skeleton/SkeletonSword (48).webp"
    ]
  },
  {
    "name": "Slaad Tadpole",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Aberration",
    "hp": 10,
    "ac": 12,
    "cr": "1/8",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Slaad Tadpole/SlaadTadpole (1).webp",
      "Slaad Tadpole/SlaadTadpole (4).webp",
      "Slaad Tadpole/SlaadTadpole (7).webp",
      "Slaad Tadpole/SlaadTadpole (10).webp",
      "Slaad Tadpole/SlaadTadpole (13).webp",
      "Slaad Tadpole/SlaadTadpole (16).webp"
    ]
  },
  {
    "name": "Smoke Mephit",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Elemental",
    "hp": 22,
    "ac": 12,
    "cr": "1/4",
    "color": "#38BDF8",
    "srd": false,
    "variants": [
      "Smoke Mephit/SmokeMephit (1).webp",
      "Smoke Mephit/SmokeMephit (4).webp",
      "Smoke Mephit/SmokeMephit (7).webp",
      "Smoke Mephit/SmokeMephit (10).webp",
      "Smoke Mephit/SmokeMephit (13).webp",
      "Smoke Mephit/SmokeMephit (16).webp"
    ]
  },
  {
    "name": "Spectator",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Aberration",
    "hp": 39,
    "ac": 14,
    "cr": "3",
    "color": "#C084FC",
    "srd": false,
    "variants": [
      "Spectator/Spectator (1).webp",
      "Spectator/Spectator (4).webp",
      "Spectator/Spectator (7).webp",
      "Spectator/Spectator (10).webp",
      "Spectator/Spectator (13).webp",
      "Spectator/Spectator (16).webp"
    ]
  },
  {
    "name": "Specter",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 22,
    "ac": 12,
    "cr": "1",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Specter/SpecterDragonborn (1).webp",
      "Specter/SpecterDwarfMale (4).webp",
      "Specter/SpecterGnomeMale (1).webp",
      "Specter/SpecterHalfElfMale (4).webp",
      "Specter/SpecterHumanFemale (3).webp",
      "Specter/SpecterHumanMale (4).webp"
    ]
  },
  {
    "name": "Spider",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 12,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Spider/SpiderCave (1).webp",
      "Spider/SpiderCave (6).webp",
      "Spider/SpiderCave (11).webp",
      "Spider/SpiderForest (5).webp",
      "Spider/SpiderSwamp (2).webp",
      "Spider/SpiderUrban (3).webp"
    ]
  },
  {
    "name": "Spined Devil",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Fiend",
    "hp": 22,
    "ac": 13,
    "cr": "2",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Spined Devil/SpinedDevil (1).webp",
      "Spined Devil/SpinedDevil (5).webp",
      "Spined Devil/SpinedDevil (9).webp",
      "Spined Devil/SpinedDevil (13).webp",
      "Spined Devil/SpinedDevil (17).webp",
      "Spined Devil/SpinedDevil (21).webp"
    ]
  },
  {
    "name": "Spirit Naga",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 75,
    "ac": 15,
    "cr": "8",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Spirit Naga/SpiritNaga (1).webp",
      "Spirit Naga/SpiritNaga (4).webp",
      "Spirit Naga/SpiritNaga (7).webp",
      "Spirit Naga/SpiritNaga (10).webp",
      "Spirit Naga/SpiritNaga (13).webp",
      "Spirit Naga/SpiritNaga (16).webp"
    ]
  },
  {
    "name": "Sprite",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Fey",
    "hp": 2,
    "ac": 15,
    "cr": "1/4",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Sprite/SpriteBowFemale (1).webp",
      "Sprite/SpriteBowFemale (7).webp",
      "Sprite/SpriteBowFemale (13).webp",
      "Sprite/SpriteBowMale (4).webp",
      "Sprite/SpriteSwordFemale (1).webp",
      "Sprite/SpriteSwordFemale (7).webp"
    ]
  },
  {
    "name": "Steam Mephit",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Elemental",
    "hp": 21,
    "ac": 10,
    "cr": "1/4",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Steam Mephit/SteamMephit (1).webp",
      "Steam Mephit/SteamMephit (4).webp",
      "Steam Mephit/SteamMephit (7).webp",
      "Steam Mephit/SteamMephit (10).webp",
      "Steam Mephit/SteamMephit (13).webp",
      "Steam Mephit/SteamMephit (16).webp"
    ]
  },
  {
    "name": "Stirge",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 2,
    "ac": 14,
    "cr": "1/8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Stirge/Stirge (1).webp",
      "Stirge/Stirge (8).webp",
      "Stirge/Stirge (15).webp",
      "Stirge/Stirge (22).webp",
      "Stirge/Stirge (29).webp",
      "Stirge/Stirge (36).webp"
    ]
  },
  {
    "name": "Stone Giant",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Giant",
    "hp": 126,
    "ac": 17,
    "cr": "7",
    "color": "#FB923C",
    "srd": true,
    "variants": [
      "Stone Giant/StoneGiantFemale (1).webp",
      "Stone Giant/StoneGiantFemale (5).webp",
      "Stone Giant/StoneGiantFemale (9).webp",
      "Stone Giant/StoneGiantFemale (13).webp",
      "Stone Giant/StoneGiantMale (2).webp",
      "Stone Giant/StoneGiantMale (6).webp"
    ]
  },
  {
    "name": "Stone Golem",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Construct",
    "hp": 178,
    "ac": 17,
    "cr": "10",
    "color": "#94A3B8",
    "srd": true,
    "variants": [
      "Stone Golem/StoneGolem (1).webp",
      "Stone Golem/StoneGolem (6).webp",
      "Stone Golem/StoneGolem (11).webp",
      "Stone Golem/StoneGolem (16).webp",
      "Stone Golem/StoneGolem (21).webp",
      "Stone Golem/StoneGolem (26).webp"
    ]
  },
  {
    "name": "Succubus",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 66,
    "ac": 15,
    "cr": "4",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Succubus/Succubus (1).webp",
      "Succubus/Succubus (5).webp",
      "Succubus/Succubus (9).webp",
      "Succubus/Succubus (13).webp",
      "Succubus/Succubus (17).webp",
      "Succubus/Succubus (21).webp"
    ]
  },
  {
    "name": "Swarm of Bats",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 22,
    "ac": 12,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Bats/SwarmOfBats (1).webp",
      "Swarm of Bats/SwarmOfBats (7).webp",
      "Swarm of Bats/SwarmOfBats (13).webp",
      "Swarm of Bats/SwarmOfBats (19).webp",
      "Swarm of Bats/SwarmOfBats (25).webp",
      "Swarm of Bats/SwarmOfBats (31).webp"
    ]
  },
  {
    "name": "Swarm of Beetles",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 22,
    "ac": 12,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Beetles/SwarmOfBeetles (1).webp",
      "Swarm of Beetles/SwarmOfBeetles (5).webp",
      "Swarm of Beetles/SwarmOfBeetles (9).webp",
      "Swarm of Beetles/SwarmOfBeetlesDesert (4).webp",
      "Swarm of Beetles/SwarmOfBeetlesDesert (8).webp",
      "Swarm of Beetles/SwarmOfBeetlesDesert (12).webp"
    ]
  },
  {
    "name": "Swarm of Centipedes",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 22,
    "ac": 12,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Centipedes/SwarmOfCentipedes (1).webp",
      "Swarm of Centipedes/SwarmOfCentipedes (4).webp",
      "Swarm of Centipedes/SwarmOfCentipedes (7).webp",
      "Swarm of Centipedes/SwarmOfCentipedes (10).webp",
      "Swarm of Centipedes/SwarmOfCentipedes (13).webp",
      "Swarm of Centipedes/SwarmOfCentipedes (16).webp"
    ]
  },
  {
    "name": "Swarm of Insects",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 22,
    "ac": 12,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Insects/SwarmOfInsects (1).webp",
      "Swarm of Insects/SwarmOfInsects (4).webp",
      "Swarm of Insects/SwarmOfInsects (7).webp",
      "Swarm of Insects/SwarmOfInsects (10).webp",
      "Swarm of Insects/SwarmOfInsects (13).webp",
      "Swarm of Insects/SwarmOfInsects (16).webp"
    ]
  },
  {
    "name": "Swarm of Poisonous Snakes",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 36,
    "ac": 14,
    "cr": "2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Poisonous Snakes/SwarmOfPoisonousSnakes (1).webp",
      "Swarm of Poisonous Snakes/SwarmOfPoisonousSnakes (5).webp",
      "Swarm of Poisonous Snakes/SwarmOfPoisonousSnakes (9).webp",
      "Swarm of Poisonous Snakes/SwarmOfPoisonousSnakes (13).webp",
      "Swarm of Poisonous Snakes/SwarmOfPoisonousSnakes (17).webp",
      "Swarm of Poisonous Snakes/SwarmOfPoisonousSnakes (21).webp"
    ]
  },
  {
    "name": "Swarm of Quippers",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 28,
    "ac": 13,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Quippers/SwarmOfQuippers (1).webp",
      "Swarm of Quippers/SwarmOfQuippers (4).webp",
      "Swarm of Quippers/SwarmOfQuippers (7).webp",
      "Swarm of Quippers/SwarmOfQuippers (10).webp",
      "Swarm of Quippers/SwarmOfQuippers (13).webp",
      "Swarm of Quippers/SwarmOfQuippers (16).webp"
    ]
  },
  {
    "name": "Swarm of Rats",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 24,
    "ac": 10,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Rats/SwarmOfRats (1).webp",
      "Swarm of Rats/SwarmOfRats (5).webp",
      "Swarm of Rats/SwarmOfRats (9).webp",
      "Swarm of Rats/SwarmOfRats (13).webp",
      "Swarm of Rats/SwarmOfRats (17).webp",
      "Swarm of Rats/SwarmOfRats (21).webp"
    ]
  },
  {
    "name": "Swarm of Ravens",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 24,
    "ac": 12,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Ravens/SwarmOfRavens (1).webp",
      "Swarm of Ravens/SwarmOfRavens (4).webp",
      "Swarm of Ravens/SwarmOfRavens (7).webp",
      "Swarm of Ravens/SwarmOfRavens (10).webp",
      "Swarm of Ravens/SwarmOfRavens (13).webp",
      "Swarm of Ravens/SwarmOfRavens (16).webp"
    ]
  },
  {
    "name": "Swarm of Spiders",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 22,
    "ac": 12,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Spiders/SwarmOfSpiders (1).webp",
      "Swarm of Spiders/SwarmOfSpiders (5).webp",
      "Swarm of Spiders/SwarmOfSpiders (9).webp",
      "Swarm of Spiders/SwarmOfSpiders (13).webp",
      "Swarm of Spiders/SwarmOfSpiders (17).webp",
      "Swarm of Spiders/SwarmOfSpiders (21).webp"
    ]
  },
  {
    "name": "Swarm of Wasps",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Swarm of Tiny beasts",
    "hp": 22,
    "ac": 12,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Swarm of Wasps/SwarmOfWasps (1).webp",
      "Swarm of Wasps/SwarmOfWasps (5).webp",
      "Swarm of Wasps/SwarmOfWasps (9).webp",
      "Swarm of Wasps/SwarmOfWasps (13).webp",
      "Swarm of Wasps/SwarmOfWasps (17).webp",
      "Swarm of Wasps/SwarmOfWasps (21).webp"
    ]
  },
  {
    "name": "Thri-kreen",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 33,
    "ac": 15,
    "cr": "1",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Thri-kreen/ThriKreen (1).webp",
      "Thri-kreen/ThriKreen (5).webp",
      "Thri-kreen/ThriKreen (9).webp",
      "Thri-kreen/ThriKreen (13).webp",
      "Thri-kreen/ThriKreen (17).webp",
      "Thri-kreen/ThriKreen (21).webp"
    ]
  },
  {
    "name": "Thug",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 32,
    "ac": 11,
    "cr": "1/2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Thug/ThugDragonbornMelee (1).webp",
      "Thug/ThugDwarfMaleRanged (4).webp",
      "Thug/ThugGnomeFemaleMelee (5).webp",
      "Thug/ThugHalfElfMaleMelee (10).webp",
      "Thug/ThugHalfOrcFemaleMelee (14).webp",
      "Thug/ThugHumanFemaleRanged (4).webp"
    ]
  },
  {
    "name": "Tiger",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 37,
    "ac": 12,
    "cr": "1",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Tiger/Tiger (1).webp",
      "Tiger/Tiger (4).webp",
      "Tiger/Tiger (7).webp",
      "Tiger/Tiger (10).webp",
      "Tiger/Tiger (13).webp",
      "Tiger/Tiger (16).webp"
    ]
  },
  {
    "name": "Treant",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Plant",
    "hp": 138,
    "ac": 16,
    "cr": "9",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Treant/TreantEvil (1).webp",
      "Treant/TreantEvil (6).webp",
      "Treant/TreantNormal (4).webp",
      "Treant/TreantNormal (9).webp",
      "Treant/TreantNormal (14).webp",
      "Treant/TreantNormal (19).webp"
    ]
  },
  {
    "name": "Tribal Warrior",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 11,
    "ac": 12,
    "cr": "1/8",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Tribal Warrior/TribalWarriorDragonbornCoastal (1).webp",
      "Tribal Warrior/TribalWarriorDwarfMaleUnderdark (9).webp",
      "Tribal Warrior/TribalWarriorElfMaleForest (20).webp",
      "Tribal Warrior/TribalWarriorHalfElfFemaleForest (16).webp",
      "Tribal Warrior/TribalWarriorHalflingMaleWinter (2).webp",
      "Tribal Warrior/TribalWarriorHumanMaleDesert (4).webp"
    ]
  },
  {
    "name": "Triceratops",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 95,
    "ac": 13,
    "cr": "5",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Triceratops/Triceratops (1).webp",
      "Triceratops/Triceratops (4).webp",
      "Triceratops/Triceratops (7).webp",
      "Triceratops/Triceratops (10).webp",
      "Triceratops/Triceratops (13).webp",
      "Triceratops/Triceratops (16).webp"
    ]
  },
  {
    "name": "Tridrone",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Construct",
    "hp": 16,
    "ac": 15,
    "cr": "1/2",
    "color": "#94A3B8",
    "srd": false,
    "variants": [
      "Tridrone/Tridrone (1).webp",
      "Tridrone/Tridrone (4).webp",
      "Tridrone/Tridrone (7).webp",
      "Tridrone/Tridrone (10).webp",
      "Tridrone/Tridrone (13).webp",
      "Tridrone/Tridrone (16).webp"
    ]
  },
  {
    "name": "Troglodyte",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 13,
    "ac": 11,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Troglodyte/Troglodyte (1).webp",
      "Troglodyte/Troglodyte (5).webp",
      "Troglodyte/Troglodyte (9).webp",
      "Troglodyte/Troglodyte (13).webp",
      "Troglodyte/Troglodyte (17).webp",
      "Troglodyte/Troglodyte (21).webp"
    ]
  },
  {
    "name": "Troll",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Giant",
    "hp": 84,
    "ac": 15,
    "cr": "5",
    "color": "#FB923C",
    "srd": true,
    "variants": [
      "Troll/TrollMountains (1).webp",
      "Troll/TrollMountains (5).webp",
      "Troll/TrollSwamp (1).webp",
      "Troll/TrollSwamp (5).webp",
      "Troll/TrollSwamp (9).webp",
      "Troll/TrollUnderdark (1).webp"
    ]
  },
  {
    "name": "Twig Blight",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Plant",
    "hp": 4,
    "ac": 13,
    "cr": "1/8",
    "color": "#22C55E",
    "srd": false,
    "variants": [
      "Twig Blight/Twig Blight (1).webp",
      "Twig Blight/Twig Blight (4).webp",
      "Twig Blight/Twig Blight (7).webp",
      "Twig Blight/Twig Blight (10).webp",
      "Twig Blight/Twig Blight (13).webp",
      "Twig Blight/Twig Blight (16).webp"
    ]
  },
  {
    "name": "Tyrannosaurus Rex",
    "size": 3,
    "sizeLabel": "Huge",
    "creatureType": "Beast",
    "hp": 136,
    "ac": 13,
    "cr": "8",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Tyrannosaurus Rex/TyrannosaurusRex (1).webp",
      "Tyrannosaurus Rex/TyrannosaurusRex (4).webp",
      "Tyrannosaurus Rex/TyrannosaurusRex (7).webp",
      "Tyrannosaurus Rex/TyrannosaurusRex (10).webp",
      "Tyrannosaurus Rex/TyrannosaurusRex (13).webp",
      "Tyrannosaurus Rex/TyrannosaurusRex (16).webp"
    ]
  },
  {
    "name": "Umber Hulk",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 93,
    "ac": 18,
    "cr": "5",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Umber Hulk/UmberHulk (1).webp",
      "Umber Hulk/UmberHulk (5).webp",
      "Umber Hulk/UmberHulk (9).webp",
      "Umber Hulk/UmberHulk (13).webp",
      "Umber Hulk/UmberHulk (17).webp",
      "Umber Hulk/UmberHulk (21).webp"
    ]
  },
  {
    "name": "Unicorn",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Celestial",
    "hp": 67,
    "ac": 12,
    "cr": "5",
    "color": "#FACC15",
    "srd": true,
    "variants": [
      "Unicorn/Unicorn (1).webp",
      "Unicorn/Unicorn (4).webp",
      "Unicorn/Unicorn (7).webp",
      "Unicorn/Unicorn (10).webp",
      "Unicorn/Unicorn (13).webp",
      "Unicorn/Unicorn (16).webp"
    ]
  },
  {
    "name": "Vampire Spawn",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 82,
    "ac": 15,
    "cr": "5",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Vampire Spawn/VampireSpawnDragonborn (1).webp",
      "Vampire Spawn/VampireSpawnGnomeMale (1).webp",
      "Vampire Spawn/VampireSpawnHalfElfFemale (4).webp",
      "Vampire Spawn/VampireSpawnHalfElfMale (1).webp",
      "Vampire Spawn/VampireSpawnHumanFemale (2).webp",
      "Vampire Spawn/VampireSpawnHumanFemale (6).webp"
    ]
  },
  {
    "name": "Veteran",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 58,
    "ac": 17,
    "cr": "3",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Veteran/VeteranDragonbornMelee (1).webp",
      "Veteran/VeteranElfMaleMelee (5).webp",
      "Veteran/VeteranHalfElfFemaleMelee (14).webp",
      "Veteran/VeteranHalflingMaleMelee (13).webp",
      "Veteran/VeteranHalfOrcMaleRanged (1).webp",
      "Veteran/VeteranHumanMaleMelee (16).webp"
    ]
  },
  {
    "name": "Vine Blight",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Plant",
    "hp": 26,
    "ac": 12,
    "cr": "1/2",
    "color": "#22C55E",
    "srd": false,
    "variants": [
      "Vine Blight/VineBlight (1).webp",
      "Vine Blight/VineBlight (4).webp",
      "Vine Blight/VineBlight (7).webp",
      "Vine Blight/VineBlight (10).webp",
      "Vine Blight/VineBlight (13).webp",
      "Vine Blight/VineBlight (16).webp"
    ]
  },
  {
    "name": "Violet Fungus",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Plant",
    "hp": 18,
    "ac": 5,
    "cr": "1/4",
    "color": "#22C55E",
    "srd": true,
    "variants": [
      "Violet Fungus/VioletFungus (1).webp",
      "Violet Fungus/VioletFungus (2).webp",
      "Violet Fungus/VioletFungus (3).webp",
      "Violet Fungus/VioletFungus (4).webp",
      "Violet Fungus/VioletFungus (5).webp",
      "Violet Fungus/VioletFungus (6).webp"
    ]
  },
  {
    "name": "Vrock",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Fiend",
    "hp": 104,
    "ac": 15,
    "cr": "6",
    "color": "#F97316",
    "srd": true,
    "variants": [
      "Vrock/Vrock (1).webp",
      "Vrock/Vrock (4).webp",
      "Vrock/Vrock (7).webp",
      "Vrock/Vrock (10).webp",
      "Vrock/Vrock (13).webp",
      "Vrock/Vrock (16).webp"
    ]
  },
  {
    "name": "Vulture",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 5,
    "ac": 10,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Vulture/Vulture (1).webp",
      "Vulture/Vulture (4).webp",
      "Vulture/Vulture (7).webp",
      "Vulture/Vulture (10).webp",
      "Vulture/Vulture (13).webp",
      "Vulture/Vulture (16).webp"
    ]
  },
  {
    "name": "Warhorse",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Beast",
    "hp": 19,
    "ac": 11,
    "cr": "1/2",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Warhorse/Warhorse (1).webp",
      "Warhorse/Warhorse (4).webp",
      "Warhorse/Warhorse (7).webp",
      "Warhorse/Warhorse (10).webp",
      "Warhorse/Warhorse (13).webp",
      "Warhorse/Warhorse (16).webp"
    ]
  },
  {
    "name": "Warhorse Skeleton",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Undead",
    "hp": 22,
    "ac": 13,
    "cr": "1/2",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Warhorse Skeleton/WarhorseSkeleton (1).webp",
      "Warhorse Skeleton/WarhorseSkeleton (5).webp",
      "Warhorse Skeleton/WarhorseSkeleton (9).webp",
      "Warhorse Skeleton/WarhorseSkeleton (13).webp",
      "Warhorse Skeleton/WarhorseSkeleton (17).webp",
      "Warhorse Skeleton/WarhorseSkeleton (21).webp"
    ]
  },
  {
    "name": "Water Elemental",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Elemental",
    "hp": 114,
    "ac": 14,
    "cr": "5",
    "color": "#38BDF8",
    "srd": true,
    "variants": [
      "Water Elemental/WaterElementalSea (1).webp",
      "Water Elemental/WaterElementalSea (4).webp",
      "Water Elemental/WaterElementalSea (7).webp",
      "Water Elemental/WaterElementalSwamp (2).webp",
      "Water Elemental/WaterElementalSwamp (5).webp",
      "Water Elemental/WaterElementalSwamp (8).webp"
    ]
  },
  {
    "name": "Water Weird",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Elemental",
    "hp": 58,
    "ac": 13,
    "cr": "3",
    "color": "#38BDF8",
    "srd": false,
    "variants": [
      "Water Weird/WaterWeird (1).webp",
      "Water Weird/WaterWeird (4).webp",
      "Water Weird/WaterWeird (7).webp",
      "Water Weird/WaterWeird (10).webp",
      "Water Weird/WaterWeird (13).webp",
      "Water Weird/WaterWeird (16).webp"
    ]
  },
  {
    "name": "Weasel",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Beast",
    "hp": 1,
    "ac": 13,
    "cr": "0",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Weasel/Weasel (1).webp",
      "Weasel/Weasel (4).webp",
      "Weasel/Weasel (7).webp",
      "Weasel/Weasel (10).webp",
      "Weasel/Weasel (13).webp",
      "Weasel/Weasel (16).webp"
    ]
  },
  {
    "name": "Werebear",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid (human",
    "hp": 135,
    "ac": 10,
    "cr": "5",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Werebear/Werebear (1).webp",
      "Werebear/Werebear (4).webp",
      "Werebear/Werebear (7).webp",
      "Werebear/Werebear (10).webp",
      "Werebear/Werebear (13).webp",
      "Werebear/Werebear (16).webp"
    ]
  },
  {
    "name": "Wereboar",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid (human",
    "hp": 78,
    "ac": 10,
    "cr": "4",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Wereboar/Wereboar (1).webp",
      "Wereboar/Wereboar (4).webp",
      "Wereboar/Wereboar (7).webp",
      "Wereboar/Wereboar (10).webp",
      "Wereboar/Wereboar (13).webp",
      "Wereboar/Wereboar (16).webp"
    ]
  },
  {
    "name": "Wererat",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid (human",
    "hp": 33,
    "ac": 12,
    "cr": "2",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Wererat/Wererat (1).webp",
      "Wererat/Wererat (5).webp",
      "Wererat/Wererat (9).webp",
      "Wererat/Wererat (13).webp",
      "Wererat/Wererat (17).webp",
      "Wererat/Wererat (21).webp"
    ]
  },
  {
    "name": "Weretiger",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid (human",
    "hp": 120,
    "ac": 12,
    "cr": "4",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Weretiger/WeretigerDesert (1).webp",
      "Weretiger/WeretigerDesert (5).webp",
      "Weretiger/WeretigerDesert (9).webp",
      "Weretiger/WeretigerJungle (2).webp",
      "Weretiger/WeretigerJungle (6).webp",
      "Weretiger/WeretigerJungle (10).webp"
    ]
  },
  {
    "name": "Werewolf",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid (human",
    "hp": 58,
    "ac": 11,
    "cr": "3",
    "color": "#E11D48",
    "srd": true,
    "variants": [
      "Werewolf/Werewolf (1).webp",
      "Werewolf/Werewolf (5).webp",
      "Werewolf/Werewolf (9).webp",
      "Werewolf/Werewolf (13).webp",
      "Werewolf/Werewolf (17).webp",
      "Werewolf/Werewolf (21).webp"
    ]
  },
  {
    "name": "White Dragon Wyrmling",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Dragon",
    "hp": 32,
    "ac": 16,
    "cr": "2",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "White Dragon Wyrmling/WhiteDragonWyrmling (1).webp",
      "White Dragon Wyrmling/WhiteDragonWyrmling (5).webp",
      "White Dragon Wyrmling/WhiteDragonWyrmling (9).webp",
      "White Dragon Wyrmling/WhiteDragonWyrmling (13).webp",
      "White Dragon Wyrmling/WhiteDragonWyrmling (17).webp",
      "White Dragon Wyrmling/WhiteDragonWyrmling (21).webp"
    ]
  },
  {
    "name": "Wight",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 45,
    "ac": 14,
    "cr": "3",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Wight/WightDragonborn (1).webp",
      "Wight/WightElfFemale (4).webp",
      "Wight/WightGnomeFemale (4).webp",
      "Wight/WightHalfElfMale (2).webp",
      "Wight/WightHalfOrcFemale (1).webp",
      "Wight/WightHumanMale (1).webp"
    ]
  },
  {
    "name": "Will-o'-Wisp",
    "size": 1,
    "sizeLabel": "Tiny",
    "creatureType": "Undead",
    "hp": 22,
    "ac": 19,
    "cr": "2",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Will-o'-Wisp/WillOWispBlue (1).webp",
      "Will-o'-Wisp/WillOWispBlue (4).webp",
      "Will-o'-Wisp/WillOWispBlue (7).webp",
      "Will-o'-Wisp/WillOWispGreen (3).webp",
      "Will-o'-Wisp/WillOWispGreen (6).webp",
      "Will-o'-Wisp/WillOWispGreen (9).webp"
    ]
  },
  {
    "name": "Winged Kobold",
    "size": 1,
    "sizeLabel": "Small",
    "creatureType": "Humanoid",
    "hp": 7,
    "ac": 13,
    "cr": "1/4",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Winged Kobold/WingedKobold (1).webp",
      "Winged Kobold/WingedKobold (5).webp",
      "Winged Kobold/WingedKobold (9).webp",
      "Winged Kobold/WingedKobold (13).webp",
      "Winged Kobold/WingedKobold (17).webp",
      "Winged Kobold/WingedKobold (21).webp"
    ]
  },
  {
    "name": "Winter Wolf",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 75,
    "ac": 13,
    "cr": "3",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Winter Wolf/WinterWolf (1).webp",
      "Winter Wolf/WinterWolf (6).webp",
      "Winter Wolf/WinterWolf (11).webp",
      "Winter Wolf/WinterWolf (16).webp",
      "Winter Wolf/WinterWolf (21).webp",
      "Winter Wolf/WinterWolf (26).webp"
    ]
  },
  {
    "name": "Wolf",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Beast",
    "hp": 11,
    "ac": 13,
    "cr": "1/4",
    "color": "#10B981",
    "srd": true,
    "variants": [
      "Wolf/Wolf (1).webp",
      "Wolf/Wolf (6).webp",
      "Wolf/Wolf (11).webp",
      "Wolf/Wolf (16).webp",
      "Wolf/Wolf (21).webp",
      "Wolf/WolfAgressive (3).webp"
    ]
  },
  {
    "name": "Worg",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 26,
    "ac": 13,
    "cr": "1/2",
    "color": "#EC4899",
    "srd": true,
    "variants": [
      "Worg/Worg (1).webp",
      "Worg/Worg (6).webp",
      "Worg/Worg (11).webp",
      "Worg/Worg (16).webp",
      "Worg/Worg (21).webp",
      "Worg/Worg (26).webp"
    ]
  },
  {
    "name": "Wraith",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 67,
    "ac": 13,
    "cr": "5",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Wraith/Wraith (1).webp",
      "Wraith/Wraith (4).webp",
      "Wraith/Wraith (7).webp",
      "Wraith/Wraith (10).webp",
      "Wraith/Wraith (13).webp",
      "Wraith/Wraith (16).webp"
    ]
  },
  {
    "name": "Wyvern",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 110,
    "ac": 13,
    "cr": "6",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Wyvern/Wyvern (1).webp",
      "Wyvern/Wyvern (3).webp",
      "Wyvern/Wyvern (5).webp",
      "Wyvern/Wyvern (7).webp",
      "Wyvern/Wyvern (9).webp",
      "Wyvern/Wyvern (11).webp"
    ]
  },
  {
    "name": "Yeti",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 51,
    "ac": 12,
    "cr": "3",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Yeti/Yeti (1).webp",
      "Yeti/Yeti (4).webp",
      "Yeti/Yeti (7).webp",
      "Yeti/Yeti (10).webp",
      "Yeti/Yeti (13).webp",
      "Yeti/Yeti (16).webp"
    ]
  },
  {
    "name": "Yochol",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Fiend",
    "hp": 136,
    "ac": 15,
    "cr": "10",
    "color": "#F97316",
    "srd": false,
    "variants": [
      "Yochol/Yochol (1).webp",
      "Yochol/Yochol (5).webp",
      "Yochol/Yochol (9).webp",
      "Yochol/Yochol (13).webp",
      "Yochol/Yochol (17).webp",
      "Yochol/Yochol (21).webp"
    ]
  },
  {
    "name": "Young Black Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 127,
    "ac": 18,
    "cr": "7",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young Black Dragon/YoungBlackDragon (1).webp",
      "Young Black Dragon/YoungBlackDragon (9).webp",
      "Young Black Dragon/YoungBlackDragon (17).webp",
      "Young Black Dragon/YoungBlackDragon (25).webp",
      "Young Black Dragon/YoungBlackDragon (33).webp",
      "Young Black Dragon/YoungBlackDragon (41).webp"
    ]
  },
  {
    "name": "Young Blue Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 152,
    "ac": 18,
    "cr": "9",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young Blue Dragon/YoungBlueDragon (1).webp",
      "Young Blue Dragon/YoungBlueDragon (8).webp",
      "Young Blue Dragon/YoungBlueDragon (15).webp",
      "Young Blue Dragon/YoungBlueDragon (22).webp",
      "Young Blue Dragon/YoungBlueDragon (29).webp",
      "Young Blue Dragon/YoungBlueDragon (36).webp"
    ]
  },
  {
    "name": "Young Brass Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 110,
    "ac": 17,
    "cr": "6",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young Brass Dragon/YoungBrassDragon (1).webp",
      "Young Brass Dragon/YoungBrassDragon (5).webp",
      "Young Brass Dragon/YoungBrassDragon (9).webp",
      "Young Brass Dragon/YoungBrassDragon (13).webp",
      "Young Brass Dragon/YoungBrassDragon (17).webp",
      "Young Brass Dragon/YoungBrassDragon (21).webp"
    ]
  },
  {
    "name": "Young Bronze Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 142,
    "ac": 18,
    "cr": "8",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young Bronze Dragon/YoungBronzeDragon (1).webp",
      "Young Bronze Dragon/YoungBronzeDragon (8).webp",
      "Young Bronze Dragon/YoungBronzeDragon (15).webp",
      "Young Bronze Dragon/YoungBronzeDragon (22).webp",
      "Young Bronze Dragon/YoungBronzeDragon (29).webp",
      "Young Bronze Dragon/YoungBronzeDragon (36).webp"
    ]
  },
  {
    "name": "Young Copper Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 119,
    "ac": 17,
    "cr": "7",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young Copper Dragon/YoungCopperDragon (1).webp",
      "Young Copper Dragon/YoungCopperDragon (5).webp",
      "Young Copper Dragon/YoungCopperDragon (9).webp",
      "Young Copper Dragon/YoungCopperDragon (13).webp",
      "Young Copper Dragon/YoungCopperDragon (17).webp",
      "Young Copper Dragon/YoungCopperDragon (21).webp"
    ]
  },
  {
    "name": "Young Gold Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 178,
    "ac": 18,
    "cr": "10",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young Gold Dragon/YoungGoldDragon (1).webp",
      "Young Gold Dragon/YoungGoldDragon (3).webp",
      "Young Gold Dragon/YoungGoldDragon (5).webp",
      "Young Gold Dragon/YoungGoldDragon (7).webp",
      "Young Gold Dragon/YoungGoldDragon (9).webp",
      "Young Gold Dragon/YoungGoldDragon (11).webp"
    ]
  },
  {
    "name": "Young Green Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 136,
    "ac": 18,
    "cr": "8",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young Green Dragon/YoungGreenDragon (1).webp",
      "Young Green Dragon/YoungGreenDragon (3).webp",
      "Young Green Dragon/YoungGreenDragon (5).webp",
      "Young Green Dragon/YoungGreenDragon (7).webp",
      "Young Green Dragon/YoungGreenDragon (9).webp",
      "Young Green Dragon/YoungGreenDragon (11).webp"
    ]
  },
  {
    "name": "Young Red Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 178,
    "ac": 18,
    "cr": "10",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young Red Dragon/YoungRedDragon (1).webp",
      "Young Red Dragon/YoungRedDragon (6).webp",
      "Young Red Dragon/YoungRedDragon (11).webp",
      "Young Red Dragon/YoungRedDragon (16).webp",
      "Young Red Dragon/YoungRedDragon (21).webp",
      "Young Red Dragon/YoungRedDragon (26).webp"
    ]
  },
  {
    "name": "Young Remorhaz",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 93,
    "ac": 14,
    "cr": "5",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Young Remorhaz/YoungRemorhaz (1).webp",
      "Young Remorhaz/YoungRemorhaz (2).webp",
      "Young Remorhaz/YoungRemorhaz (3).webp",
      "Young Remorhaz/YoungRemorhaz (4).webp",
      "Young Remorhaz/YoungRemorhaz (5).webp",
      "Young Remorhaz/YoungRemorhaz (6).webp"
    ]
  },
  {
    "name": "Young Silver Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 168,
    "ac": 18,
    "cr": "9",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young Silver Dragon/YoungSilverDragon (1).webp",
      "Young Silver Dragon/YoungSilverDragon (2).webp",
      "Young Silver Dragon/YoungSilverDragon (3).webp",
      "Young Silver Dragon/YoungSilverDragon (4).webp",
      "Young Silver Dragon/YoungSilverDragon (5).webp",
      "Young Silver Dragon/YoungSilverDragon (6).webp"
    ]
  },
  {
    "name": "Young White Dragon",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Dragon",
    "hp": 133,
    "ac": 17,
    "cr": "6",
    "color": "#EF4444",
    "srd": true,
    "variants": [
      "Young White Dragon/YoungWhiteDragon (1).webp",
      "Young White Dragon/YoungWhiteDragon (5).webp",
      "Young White Dragon/YoungWhiteDragon (9).webp",
      "Young White Dragon/YoungWhiteDragon (13).webp",
      "Young White Dragon/YoungWhiteDragon (17).webp",
      "Young White Dragon/YoungWhiteDragon (21).webp"
    ]
  },
  {
    "name": "Yuan-ti Abomination",
    "size": 2,
    "sizeLabel": "Large",
    "creatureType": "Monstrosity",
    "hp": 127,
    "ac": 15,
    "cr": "7",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Yuan-ti Abomination/YuanTiAbominationMelee (1).webp",
      "Yuan-ti Abomination/YuanTiAbominationMelee (7).webp",
      "Yuan-ti Abomination/YuanTiAbominationMelee (13).webp",
      "Yuan-ti Abomination/YuanTiAbominationMelee (19).webp",
      "Yuan-ti Abomination/YuanTiAbominationMelee (25).webp",
      "Yuan-ti Abomination/YuanTiAbominationRanged (1).webp"
    ]
  },
  {
    "name": "Yuan-ti Malison (Type 1)",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 66,
    "ac": 12,
    "cr": "3",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Yuan-ti Malison (Type 1)/YuanTiMalisonType1Melee (1).webp",
      "Yuan-ti Malison (Type 1)/YuanTiMalisonType1Melee (5).webp",
      "Yuan-ti Malison (Type 1)/YuanTiMalisonType1Melee (9).webp",
      "Yuan-ti Malison (Type 1)/YuanTiMalisonType1Melee (13).webp",
      "Yuan-ti Malison (Type 1)/YuanTiMalisonType1Melee (17).webp",
      "Yuan-ti Malison (Type 1)/YuanTiMalisonType1Ranged (4).webp"
    ]
  },
  {
    "name": "Yuan-ti Malison (Type 3)",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Monstrosity",
    "hp": 66,
    "ac": 12,
    "cr": "3",
    "color": "#EC4899",
    "srd": false,
    "variants": [
      "Yuan-ti Malison (Type 3)/YuanTiMalisonType2FemaleMelee (1).webp",
      "Yuan-ti Malison (Type 3)/YuanTiMalisonType2FemaleMelee (4).webp",
      "Yuan-ti Malison (Type 3)/YuanTiMalisonType2FemaleMeleeNSFW (1).webp",
      "Yuan-ti Malison (Type 3)/YuanTiMalisonType2FemaleRanged (3).webp",
      "Yuan-ti Malison (Type 3)/YuanTiMalisonType2FemaleRanged (6).webp",
      "Yuan-ti Malison (Type 3)/YuanTiMalisonType2MaleMelee (2).webp"
    ]
  },
  {
    "name": "Yuan-ti Pureblood",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Humanoid",
    "hp": 40,
    "ac": 11,
    "cr": "1",
    "color": "#E11D48",
    "srd": false,
    "variants": [
      "Yuan-ti Pureblood/YuanTiPurebloodFemale (1).webp",
      "Yuan-ti Pureblood/YuanTiPurebloodFemale (4).webp",
      "Yuan-ti Pureblood/YuanTiPurebloodMale (1).webp",
      "Yuan-ti Pureblood/YuanTiPurebloodMale (4).webp",
      "Yuan-ti Pureblood/YuanTiPurebloodMale (7).webp",
      "Yuan-ti Pureblood/YuanTiPurebloodMale (10).webp"
    ]
  },
  {
    "name": "Zombie",
    "size": 1,
    "sizeLabel": "Medium",
    "creatureType": "Undead",
    "hp": 22,
    "ac": 8,
    "cr": "1/4",
    "color": "#A855F7",
    "srd": true,
    "variants": [
      "Zombie/ZombieDragonborn (1).webp",
      "Zombie/ZombieDwarfMale (6).webp",
      "Zombie/ZombieGnomeFemale (3).webp",
      "Zombie/ZombieHalfElfMale (1).webp",
      "Zombie/ZombieHalflingMale (16).webp",
      "Zombie/ZombieHumanFemale (18).webp"
    ]
  }
];
