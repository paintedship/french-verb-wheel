
const tenses = [
  "présent",
  "passé composé",
  "imparfait",
  "futur simple",
  "conditionnel",
  "subjonctif présent",
  "plus-que-parfait",
  "passé simple",
  "impératif"
];

const persons = ["je", "tu", "il/elle", "nous", "vous", "ils/elles"];

const verbs = [
  {
    infinitive: "parler",
    english: "to speak",
    group: "er",
    conjugations: {
      "présent": ["parle","parles","parle","parlons","parlez","parlent"],
      "imparfait": ["parlais","parlais","parlait","parlions","parliez","parlaient"],
      "futur simple": ["parlerai","parleras","parlera","parlerons","parlerez","parleront"]
    }
  },
  {
    infinitive: "finir",
    english: "to finish",
    group: "ir",
    conjugations: {
      "présent": ["finis","finis","finit","finissons","finissez","finissent"]
    }
  },
  {
    infinitive: "être",
    english: "to be",
    group: "irregular",
    conjugations: {
      "présent": ["suis","es","est","sommes","êtes","sont"],
      "imparfait": ["étais","étais","était","étions","étiez","étaient"]
    }
  },
  {
    infinitive: "avoir",
    english: "to have",
    group: "irregular",
    conjugations: {
      "présent": ["ai","as","a","avons","avez","ont"]
    }
  }
];
