import { useEffect, useState } from "react";
import "./App.css";
import "./components/Button"
import "./components/PokemonDisplay.jsx"
import SearchBar from "./components/SearchBar.jsx";"./components/SearchBar.jsx"
import Button from "./components/Button";
import PokemonModalCard from './components/PokemonModalCard.jsx'
import { SCREEN_VIEWS , NAV_BUTTONS} from "./consts/screens"

import {fetchGenerationPekoemons} from './services/API.js'
import PokemonDisplay from "./components/PokemonDisplay.jsx";
function App() {

    const [pokemons, setPokemons] = useState([])
    const [screenValue,setScreen] = useState(1)
    const [search,setSearch] = useState("")
    const [isLoading, setIsLoading] = useState(true)
    const [selectedPokemon, setSelectedPokemon] = useState(null)
    const [favoritePokemons, setFavoritePokemons] = useState([])

    useEffect(() => {
        setIsLoading(true)
        fetchGenerationPekoemons(screenValue).then((pokes) => {
                setPokemons(pokes)
                setIsLoading(false)
            })
    }, [screenValue])

    const toggleFavorite = (pokemon) => {
        setFavoritePokemons((prev) => {
            const exists = prev.find((p) => p.id === pokemon.id)

            if (exists) {
                return prev.filter((p) => p.id !== pokemon.id)
            }

            return [...prev, pokemon]
        })
    }

    const renderMainContent = () => {
        switch (screenValue) {
            case SCREEN_VIEWS.FAVORITE_POKEMONS:
                return (
                    <PokemonDisplay 
                selectPokemon={setSelectedPokemon}
            pokemons={favoritePokemons} search={search} isLoading={isLoading}></PokemonDisplay>
        
                )
            default: 
                return (
                    <PokemonDisplay 
                selectPokemon={setSelectedPokemon}
            pokemons={pokemons} search={search} isLoading={isLoading}></PokemonDisplay>
        
                )
        }
    }

    return (
        <div className="bg-emerald-200 min-h-screen h-fit pt-0.5 ">
            <div className="grid grid-cols-5 gap-4 bg-violet-300 p-3 rounded-4xl mt-2 mx-3 mb-4">
                {NAV_BUTTONS.map((element)=>{
                    return <Button
                    text={element.label}
                    setScreen={setScreen}
                    value={element.screenKey}
                    screenValue={screenValue}
                    >
                    </Button>
                })}
            </div>
            <SearchBar setSearch={setSearch} value={search}></SearchBar>
            

            {renderMainContent()}
            
            {selectedPokemon && (
                <PokemonModalCard 
                    pokemon={selectedPokemon}
                    onClose={() => setSelectedPokemon(null)}
                    isFavorite={favoritePokemons.some(
                        (p) => p.id === selectedPokemon?.id
                    )}
                    onToggleFavorite={toggleFavorite}
                >

                </PokemonModalCard>
            )}
        </div>
    );
}

export default App;
