<template>
    <section>
        <img v-if="!showPokemon" :src="pokemonImage" alt="imagen pokemon" class="brightness-0 h-[200px] my-6">
        <img v-else="pokemonImage" :src="pokemonImage" alt="imagen pokemon" class=" h-[200px] my-6">
    </section>
</template>

<script setup lang="ts">
import { computed } from 'vue';


interface Props {
    pokemonId: number;
    showPokemon?: boolean;
}

const props = defineProps<Props>();
const pokemonImage = computed(() =>`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${props.pokemonId}.svg`);
</script>

<style scoped>
    img{
        user-select: none;
        -moz-user-select: none;
        -webkit-user-select: none;
        -webkit-user-drag: none;
        -ms-user-select: none;
    }
</style>