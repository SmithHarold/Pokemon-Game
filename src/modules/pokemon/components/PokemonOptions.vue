<template>
    <section class="mt-5 flex flex-col">
        <button v-for="{name, id} in options" 
        :key="id"
        @click="$emit('selectedOption', id)" 
        :class="['capitalize disabled:shadow-none disabled:bg-gray-100 disabled:hover:bg-none',
        {
            correct: id === correctAnswer && blockSelection,
            incorrect: id !== correctAnswer && blockSelection,
        }
            
        ]"
        :disabled="blockSelection">
            {{ name }}
        </button>
    </section>      
</template>

<script setup lang="ts">
import type { Pokemon } from '../interfaces';
interface Props {
    options: Pokemon[];
    blockSelection: boolean;
    correctAnswer: number;
}

defineProps<Props>();

defineEmits<{
    selectedOption: [id: number];
}>();
</script>

<style scoped>
button {
    @apply bg-white rounded-lg p-3 m-2 cursor-pointer w-40 
    text-center transition-all duration-300 ease-in-out transform
                         focus:outline-none focus:ring-4 focus:ring-blue-800 ;                        
}

/* Hover solo cuando NO está deshabilitado */
button:not(:disabled):hover {
    @apply bg-blue-500 scale-110 shadow-[0_0_30px_rgba(59,130,246,0.8),0_0_40px_rgba(168,85,247,0.6)];
}

/* Eliminar COMPLETAMENTE el hover cuando está deshabilitado o tiene las clases */
button:disabled,
button.correct,
button.incorrect {
    @apply cursor-not-allowed;
}

.correct {
    @apply bg-green-500 text-white;
}

.incorrect {
    @apply bg-red-500 text-white;
}
</style>