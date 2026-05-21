import fetch from "node-fetch";

interface PokemonResults {
  count: number;
  next?: string;
  previous?: string;
  results: {
    name: string;
    url: string;
  }[];
}

function fetchPokemon(url: string, cp: (data: PokemonResults) => void): void;
function fetchPokemon(url: string): Promise<PokemonResults>;
function fetchPokemon(
  url: string,
  cp?: (data: PokemonResults) => void,
): unknown {
  if (cp) {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        cp(data as PokemonResults);
      });
  } else {
    return fetch(url).then((res) => res.json());
  }
}

fetchPokemon("https://pokeapi.co/api/v2/pokemon?limit=10", (data) => {
  data.results.forEach((pokemon) => console.log(pokemon.name));
});

// (async function () {
//   const data = await fetchPokemon("https://pokeapi.co/api/v2/pokemon?limit=10");
//   data.results.forEach((pokemon) => console.log(pokemon.name));
// })();
