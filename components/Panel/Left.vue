<template>
  <div class="left-panel pa-4 bg-grey-darken-3">
    <h3 class="mb-4">Personajes</h3>
    <v-btn block @click="store.addCharacter()" class="mb-4">Añadir Personaje</v-btn>

    <v-divider class="my-4"></v-divider>

    <h3 class="mb-4">Grabación de Audio</h3>
    <AudioRecorder />

  </div>
</template>

<script setup>
import AudioRecorder from '~/components/Audio/Recorder.vue';
const store = useComicStore();
</script>

<style scoped>
.left-panel {
  height: 100%;
  overflow-y: auto;
}
</style>
