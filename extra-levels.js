(function (root) {
  const levels = root.HLevels.LEVELS;
  const copy = (key) => JSON.parse(JSON.stringify(levels.find((level) => level.key === key)));

  const additions = [
    {
      source: "br2",
      level: {
        id: 17, key: "bonus1", year: 1976, title: "Наконец-то раздельно",
        intro: "Семья Мельниковых переезжает из хрущёвки в двухкомнатную брежневку. Комнаты теперь изолированные: у родителей своя спальня, у сына — своя. Разместите мебель так, чтобы проход в кухню и ванную оставался свободным.",
        family: [{ role: "Отец", age: 36 }, { role: "Мать", age: 34 }, { role: "Сын", age: 12 }],
        items: [{ type: "stenka" }, { type: "divan" }, { type: "krovat1" }, { type: "pismenny" }, { type: "shifoner" }, { type: "kuhstol" }, { type: "taburet", count: 3 }, { type: "holod" }, { type: "tv" }],
        dining: 3, deskAtWindow: true,
        fact: "В брежневках комнаты чаще делали изолированными, а кухни — просторнее, чем в массовых хрущёвках. В двухкомнатной квартире можно было отделить спальню от общей комнаты.", src: [12, 13]
      }
    },
    {
      source: "br3",
      level: {
        id: 18, key: "bonus2", year: 1979, title: "Комната для школьника",
        intro: "У Лариных трое детей разного возраста. Старшая дочь готовится к экзаменам, младшему нужен тихий угол для сна. Разделите мебель по комнатам и поставьте письменный стол у окна.",
        family: [{ role: "Отец", age: 40 }, { role: "Мать", age: 38 }, { role: "Дочь", age: 16 }, { role: "Сын", age: 11 }, { role: "Сын", age: 4 }],
        items: [{ type: "stenka" }, { type: "divan" }, { type: "krovat1", count: 3 }, { type: "pismenny", count: 2 }, { type: "shifoner" }, { type: "kuhstol" }, { type: "taburet", count: 4 }, { type: "holod" }, { type: "tv", optional: true }],
        dining: 5, deskAtWindow: true,
        fact: "В трёхкомнатных брежневках у детей могла появиться отдельная комната. Площади и планировки различались по серии дома.", src: [12, 13]
      }
    },
    {
      source: "br3",
      level: {
        id: 19, key: "bonus3", year: 1982, title: "Большое новоселье",
        intro: "Кузнецовы наконец переехали в трёхкомнатную квартиру. Родители, бабушка и трое детей — шесть человек. Обустройте детскую, спальню и общую комнату, не загромождая проходы.",
        family: [{ role: "Отец", age: 42 }, { role: "Мать", age: 40 }, { role: "Бабушка", age: 67 }, { role: "Дочь", age: 15 }, { role: "Сын", age: 10 }, { role: "Дочь", age: 6 }],
        items: [{ type: "stenka" }, { type: "divan" }, { type: "krovat1", count: 4 }, { type: "pismenny", count: 2 }, { type: "shifoner" }, { type: "kuhstol" }, { type: "taburet", count: 6 }, { type: "holod" }, { type: "tv" }, { type: "kreslo", optional: true }],
        dining: 6, deskAtWindow: true,
        fact: "Трёхкомнатные квартиры позволяли расселить большую семью по отдельным комнатам, хотя кухня и общая площадь зависели от серии дома.", src: [12]
      }
    }
  ];

  for (const item of additions) {
    const level = Object.assign(copy(item.source), item.level);
    levels.push(level);
  }
})(typeof window !== "undefined" ? window : globalThis);
