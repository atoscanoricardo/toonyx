<template>
  <div class="right-panel pa-4 bg-grey-darken-3">
    <h3 class="mb-4">Propiedades</h3>
    
    <div v-if="selectedCharacter">
      <v-text-field
        label="Nombre"
        v-model="selectedCharacter.name"
        @update:modelValue="updateName"
        density="compact"
      ></v-text-field>

      <v-text-field
        label="Posición X"
        :model-value="Math.round(selectedCharacter.x)"
        readonly
        density="compact"
      ></v-text-field>

      <v-text-field
        label="Posición Y"
        :model-value="Math.round(selectedCharacter.y)"
        readonly
        density="compact"
      ></v-text-field>

    </div>
    <div v-else>
      <p class="text-grey">Selecciona un personaje para ver sus propiedades.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const store = useComicStore();

const selectedCharacter = computed(() => {
  return store.characters.find(c => c.id === store.selectedCharacterId);
});

const updateName = (newName) => {
  if (selectedCharacter.value) {
    // Esto requerirá una nueva acción en el store
    store.updateCharacterProperty(selectedCharacter.value.id, 'name', newName);
  }
};

</script>

<style scoped>
.right-panel {
  height: 100%;
  overflow-y: auto;
}
</style>
