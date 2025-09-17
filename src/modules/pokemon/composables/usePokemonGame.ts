import { computed, onMounted, ref } from "vue";
import { GameStatus } from "../interfaces/gaem-status-enum";
import { pokemonApi } from "../api/pokemonApi";
import { Pokemon, PokemonListResponse } from "../interfaces";

import { spread } from "axios";
import confetti from "canvas-confetti";

export const usePokemonGame = () => {
    const gameStatus = ref<GameStatus>(GameStatus.playing);
    const pokemons = ref<Pokemon[]>([]);
    const pokemonOption = ref<Pokemon[]>([]);

    // nuevos estados para estadisticas
    const gamesWon = ref(0);
    const gamesLost = ref(0);
    const showStats = ref(false);

    const randomPokemon = computed(()=>pokemonOption.value[Math.floor(Math.random() * pokemonOption.value.length)]);

    const isLoading = computed(() => pokemons.value.length === 0);
    const getPokemons = async(): Promise<Pokemon[]> => {
        const response = await pokemonApi.get<PokemonListResponse>('/?limit=151');
        const pokemonsArray = response.data.results.map(pokemon => {

        const urlParts = pokemon.url.split('/');
        const id = urlParts[urlParts.length -2] ?? 0;
        return {
            name: pokemon.name,
            id: +id,
        };
       });
        return pokemonsArray.sort(() => Math.random() - 0.5);
    };
const getNextRound = (howMany: number = 4) => {
    gameStatus.value = GameStatus.playing;
    pokemonOption.value = pokemons.value.splice(0, howMany);
    pokemons.value = pokemons.value.slice(howMany);
};


const checkAnswer = (id: number) => {
    if (gameStatus.value !== GameStatus.playing) return;
        
        const hasWon = randomPokemon.value.id === id;
        
        if (hasWon) {
            gameStatus.value = GameStatus.won;
            gamesWon.value++; // Incrementar partidas ganadas
            confetti({
                particleCount: 400,
                spread: 150,
                origin: { y: 0.6 }
            });
        } else {
            gameStatus.value = GameStatus.lost;
            gamesLost.value++; // Incrementar partidas perdidas
        }
    };

     // Función para manejar el "volver a jugar" y mostrar stats
    const handlePlayAgain = () => {
        if (!showStats.value) {
            // Primera vez que clickean - mostrar estadísticas
            showStats.value = true;
        } else {
            // Segunda vez - reiniciar el juego
            showStats.value = false;
            getNextRound();
        }
    };

    // Reiniciar el juego completamente (opcional)
    const resetGame = async () => {
        showStats.value = false;
        gamesWon.value = 0;
        gamesLost.value = 0;
        pokemons.value = await getPokemons();
        getNextRound();
    };


    onMounted(async() => {
        pokemons.value = await getPokemons();
        getNextRound();

        
        
    });

    return {
         gameStatus,
        isLoading,
        pokemonOption,
        randomPokemon,
        getNextRound,
        checkAnswer,
        gamesWon,
        gamesLost,
        showStats,
        handlePlayAgain,
        resetGame
        

    };
};