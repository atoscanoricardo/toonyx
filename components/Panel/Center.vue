<template>
  <div class="center-panel" ref="container">
    <v-stage v-if="containerSize.width" :config="stageConfig">
      <v-layer>
        <!-- Fondo -->
        <v-rect :config="backgroundConfig" />

        <!-- Personajes -->
        <Character
          v-for="char in characters"
          :key="char.id"
          :config="char"
          :mouth-shape="characterMouthShapes[char.id] || 'closed'"
          @mousedown="handleSelectCharacter(char.id)"
        />
      </v-layer>
    </v-stage>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import Character from '~/components/Character/index.vue';

const store = useComicStore();
const container = ref(null);
const containerSize = ref({ width: 0, height: 0 });

const characters = computed(() => store.characters);
const characterMouthShapes = computed(() => store.characterMouthShapes);

// --- Configuración del Lienzo ---
const stageConfig = computed(() => ({
  width: containerSize.value.width,
  height: containerSize.value.height,
}));

const backgroundConfig = computed(() => ({
  width: containerSize.value.width,
  height: containerSize.value.height,
  fill: '#F0F4F8',
}));

// --- Lógica de Interacción ---
const handleSelectCharacter = (id) => {
  store.setSelectedCharacter(id);
};

// --- Manejo de Redimensionamiento ---
const handleResize = () => {
  if (container.value) {
    containerSize.value.width = container.value.offsetWidth;
    containerSize.value.height = container.value.offsetHeight;
  }
};

onMounted(() => {
  handleResize();
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});
</script>

<style scoped>
.center-panel {
  width: 100%;
  height: 100%;
  overflow: hidden;
}
</style>