function simpleState<T>(initial: T): [() => T, (v: T) => void] {
  let str: T = initial;
  return [
    () => str,
    (v: T) => {
      str = v;
    },
  ];
}

const [st1Getter, st1Setter] = simpleState(10);
console.log(st1Getter());
st1Setter(62);
console.log(st1Getter());

const [st2Getter, st2Setter] = simpleState<string | null>(null);
console.log(st2Getter());
st2Setter("Hiii");
console.log(st2Getter());

interface Rank<RankItem> {
  item: RankItem;
  rank: number;
}

function ranker<RankItem>(
  items: RankItem[],
  rank: (v: RankItem) => number,
): RankItem[] {
  const ranks: Rank<RankItem>[] = items.map((item) => ({
    item,
    rank: rank(item),
  }));

  ranks.sort((a, b) => a.rank - b.rank);
  return ranks.map((rank) => rank.item);
}

interface Player {
  name: string;
  power: number;
}

const players: Player[] = [
  {
    name: "Benzema",
    power: 95,
  },
  {
    name: "Kroos",
    power: 90,
  },
  {
    name: "CR7",
    power: 100,
  },
];

const ranks = ranker<Player>(players, ({ power }) => power);
console.log(ranks);
