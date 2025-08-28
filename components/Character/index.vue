<template>
  <v-group :config="groupConfig">
    <!-- Cuerpo -->
    <v-rect :config="bodyConfig" />
    <!-- Cabeza -->
    <v-circle :config="headConfig" />
    <!-- Ojos -->
    <v-circle :config="eye1Config" />
    <v-circle :config="eye2Config" />
    <!-- Boca -->
    <v-ellipse :config="mouthConfig" />
  </v-group>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  config: {
    type: Object,
    required: true,
  },
  mouthShape: {
    type: String,
    default: 'closed', // closed, a, e, i, o, u
  },
});

const groupConfig = computed(() => ({
  x: props.config.x,
  y: props.config.y,
  draggable: true,
}));

const bodyConfig = {
  width: 80,
  height: 100,
  fill: '#4CAF50',
  cornerRadius: 10,
};

const headConfig = {
  x: 40,
  y: -30,
  radius: 40,
  fill: '#FFDDC1',
};

const eye1Config = {
  x: 25,
  y: -40,
  radius: 5,
  fill: 'black',
};

const eye2Config = {
  x: 55,
  y: -40,
  radius: 5,
  fill: 'black',
};

// --- Formas de la boca ---
const mouthShapes = {
  closed: { radiusX: 10, radiusY: 2 },
  a: { radiusX: 15, radiusY: 10 },
  e: { radiusX: 12, radiusY: 6 },
  i: { radiusX: 10, radiusY: 8 },
  o: { radiusX: 12, radiusY: 12 },
  u: { radiusX: 8, radiusY: 10 },
};

const mouthConfig = computed(() => ({
  x: 40,
  y: -15,
  radius: mouthShapes[props.mouthShape] || mouthShapes.closed,
  fill: 'black',
}));

</script>