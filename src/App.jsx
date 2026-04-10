import { useState } from "react";
import "./App.css";
import Button from "./components/Button"
import PokemonDisplay from "./components/PokemonDisplay";
import PokemonModalCard from "./components/PokemonModalCard";
function App() {
    const [currentScreen, setScreen] = useState(1);
    const buttonsDescription =[{
        value:1,
        text:"Generation I"
    },
    {
        value:2,
        text:"Generation II"
    },
    {
        value:3,
        text:"Generation III"
    },
    {
        value:4,
        text:"Generation IV"
    },
    {
        value:5,
        text:"Generation V"
    },
    {
        value:6,
        text:"Generation VI"
    },
    {
        value:7,
        text:"Generation VII"
    },
    {
        value:8,
        text:"Generation VIII"
    },
    {
        value:9,
        text:"Generation IX"
    },
    {
        value:10,
        text:"Favorite"
    }
    ]
    
    const [selectedPokemon, setSelectedPokemon] = useState(null);
    const [selectedPokemonDetails, setSelectedPokemonDetails] = useState(null);
    const [isLoadingSelectedPokemon, setIsLoadingPokemon] = useState(false);
    const [favortiesPokemons, setFavoritePokemons] = useState([]);

    let pokemons = [];

    const fetchAllPokemons = async (
        url = "https://pokeapi.co/api/v2/pokemon?limit=20",
    ) => {
        const res = await fetch(url);
        const data = await res.json();

        const detailRequests = data.results.map((pokemon) =>
            fetch(pokemon.url).then((res) => res.json()),
        );
        const details = await Promise.all(detailRequests);

        return details;
    };

    fetchAllPokemons().then((d) => {
        pokemons = d;
    });

    const fetchSelectedPokemon = async (pokemon) => {
        setSelectedPokemon(pokemon);
        setIsLoadingPokemon(true);

        try {
            const res = await fetch(
                `https://pokeapi.co/api/v2/pokemon/${pokemon.name}`,
            );

            const data = await res.json();
            // console.log("Fetched Pokemon", data);

            setSelectedPokemonDetails(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoadingPokemon(false);
        }
    };

    const toggleFavorite = (pokemon) => {
        setFavoritePokemons((prev) => {
            const exists = prev.find((p) => p.id === pokemon.id);

            if (exists) {
                return prev.filter((p) => p.id !== pokemon.id);
            }

            return [...prev, pokemon];
        });
    };
    return (
        <>
            <div className="bg-blue-300 w-screen h-screen">
                <div className="grid grid-cols-5 gap-4 p-4">
                    {buttonsDescription.map((buttonDesc)=>{
                        const isSelected = buttonDesc.value === currentScreen;
                        return <Button text={buttonDesc.text} setScreen={setScreen} value={buttonDesc.value} isSelected={isSelected}></Button>
                    })}
                </div>
                <PokemonDisplay></PokemonDisplay>

                <button onClick={() => fetchSelectedPokemon(pokemons[5])}>
                    Set Selected Pokemon
                </button>

                <div>
                    <h1>Favorites</h1>
                    <ul>
                        {favortiesPokemons.map((p) => (
                            <li key={p.id}>{p.name}</li>
                        ))}
                    </ul>
                </div>
            </div>

            {selectedPokemon && (
                <PokemonModalCard
                    pokemon={selectedPokemonDetails}
                    isLoading={isLoadingSelectedPokemon}
                    onToggleFavorite={toggleFavorite}
                    isFavorite={favortiesPokemons.some(
                        (p) => p.id === selectedPokemonDetails?.id,
                    )}
                    onClose={() => setSelectedPokemon(null)}
                />
            )}
        </>
    );
}

export default App;
