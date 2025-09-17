<template>
    <section v-if="isLoading || randomPokemon.id == null" class="flex flex-col justify-center items-center w-screen h-screen">
        <h1 class="text-3xl">Espere por favor</h1>
        <h3 class="animate-pulse">Cargando Pokemons</h3>
    </section>

    <section v-else class="flex w-screen h-screen">
        <!-- Contenedor principal del juego (izquierda) -->
        <div class="flex flex-col justify-center items-center flex-1">
            <h1 class="text-yellow-400 font-bold text-5xl decoration-black mb-4">¿Quien es este Pokemon</h1>

            <h3 class="capitalize text-xl mb-6">{{ gameStatus }}</h3>

            <!-- pokemon picture -->
            <PokemonPicture :pokemon-id="randomPokemon.id" 
                            :show-pokemon="gameStatus !== GameStatus.playing" />

            <!-- pokemon Options -->
            <PokemonOptions 
                :options="options"
                :block-selection="gameStatus !== GameStatus.playing" 
                :correct-answer="randomPokemon.id"
                @selected-option="checkAnswer"/>

            <button 
                v-if="gameStatus !== GameStatus.playing" 
                @click="handlePlayAgain" 
                class="uppercase rounded-lg bg-blue-800 text-white p-3 mt-8 focus:ring-4 focus:ring-blue-800 hover:bg-blue-700 transition-colors"
            >
                {{ showStats ? 'Continuar jugando' : 'Volver a jugar' }}
            </button>
        </div>

        <!-- Panel de estadísticas (derecha) -->
        <div v-if="showStats" class="stats-panel animate-slide-in">
            <div class="text-3xl font-bold mb-6 text-center">🏆 Estadísticas 🏆</div>
            <div class="space-y-4">
                <div class="stat-item">
                    <span class="text-green-600">✅ Ganadas:</span>
                    <span class="text-2xl font-bold">{{ gamesWon }}</span>
                </div>
                <div class="stat-item">
                    <span class="text-red-600">❌ Perdidas:</span>
                    <span class="text-2xl font-bold">{{ gamesLost }}</span>
                </div>
                <div class="stat-item total">
                    <span class="text-blue-600">📊 Total de Partidas:</span>
                    <span class="text-2xl font-bold">{{ gamesWon + gamesLost }}</span>
                </div>
            </div>
            
            <button 
                @click="resetGame" 
                class="reset-btn"
            >
                Reiniciar contadores
            </button>
        </div>
    </section>
</template>

<script setup lang="ts">
import PokemonOptions from '../components/PokemonOptions.vue';
import PokemonPicture from '../components/PokemonPicture.vue';
import {usePokemonGame} from '../composables/usePokemonGame';
import { GameStatus } from '../interfaces';

const {
    randomPokemon, 
    isLoading, 
    gameStatus, 
    pokemonOption: options, 
    checkAnswer, 
    getNextRound,
    gamesWon,
    gamesLost,
    showStats,
    handlePlayAgain,
    resetGame
} = usePokemonGame();


</script>

<style scoped>
.stats-panel {
    @apply w-80 bg-white bg-opacity-95 p-6 shadow-xl border-l-2 border-yellow-400;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

.stat-item {
    @apply flex justify-between items-center p-3 bg-gray-50 rounded-lg border;
}

.stat-item.total {
    @apply bg-blue-50 border-blue-200 mt-4;
}

.reset-btn {
    @apply w-full mt-6 uppercase rounded-lg bg-gray-500 text-white p-3 hover:bg-gray-600 transition-colors;
}

.animate-slide-in {
    animation: slideIn 0.5s ease-in-out;
}

@keyframes slideIn {
    from { 
        opacity: 0; 
        transform: translateX(100%); 
    }
    to { 
        opacity: 1; 
        transform: translateX(0); 
    }
}

/* Responsive para móviles */
@media (max-width: 768px) {
    .stats-panel {
        @apply w-64;
    }
    
    section {
        flex-direction: column;
    }
}
</style>