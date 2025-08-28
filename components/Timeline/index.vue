<template>
  <div class="timeline-container bg-grey-darken-4 text-white">
    <!-- Controles -->
    <div class="controls pa-2 d-flex align-center gap-2 bg-grey-darken-3">
      <v-btn size="small" icon="mdi-play" @click="store.togglePlayback"></v-btn>
      <v-btn size="small" icon="mdi-rewind" @click="store.setPlayheadPosition(0)"></v-btn>
      <v-divider vertical></v-divider>
      <v-btn size="small" icon="mdi-plus" @click=""></v-btn>
      <span class="text-caption">Capa</span>
      <v-divider vertical></v-divider>
      <v-btn size="small" icon="mdi-magnify-plus-outline" @click="store.zoomIn()"></v-btn>
      <v-btn size="small" icon="mdi-magnify-minus-outline" @click="store.zoomOut()"></v-btn>
    </div>

    <!-- Línea de tiempo -->
    <div class="timeline-scroll-wrapper" ref="scrollWrapper">
      <div class="layers-panel bg-grey-darken-2">
        <div v-for="track in tracks" :key="track.id" class="layer-info">
          {{ track.name }}
        </div>
      </div>

      <svg :width="totalWidth" :height="totalHeight" class="timeline-svg">
        <!-- 1. Cabecera de la regla de tiempo -->
        <g class="header" @mousedown="handleTimelineInteraction">
          <rect :width="totalWidth" :height="totalHeight" fill="transparent" cursor="pointer" />
          <rect :width="totalWidth" :height="HEADER_HEIGHT" fill="#333" style="pointer-events: none;" />
          <g v-for="sec in timeMarkers" :key="sec.time" style="pointer-events: none;">
            <line :x1="sec.x" y1="0" :x2="sec.x" :y2="HEADER_HEIGHT" stroke="#555" stroke-width="1" />
            <text :x="sec.x + 4" y="16" fill="#ccc" font-size="10">{{ sec.time }}s</text>
          </g>
        </g>

        <!-- 2. Pistas y Keyframes -->
        <g :transform="`translate(0, ${HEADER_HEIGHT})`">
          <g v-for="(track, index) in tracks" :key="track.id" class="track">
            <!-- Fondo de la pista -->
            <rect :y="index * TRACK_HEIGHT" :width="totalWidth" :height="TRACK_HEIGHT" :fill="index % 2 === 0 ? '#424242' : '#4f4f4f'" />

            <!-- Keyframes en la pista -->
            <g v-for="keyframe in track.keyframes" :key="keyframe.id">
              <rect 
                :x="keyframe.startTime * pixelsPerSecond" 
                :y="index * TRACK_HEIGHT + 5" 
                :width="keyframe.duration * pixelsPerSecond" 
                :height="TRACK_HEIGHT - 10" 
                fill="#3E88E8" 
                rx="3" 
                ry="3" 
                class="keyframe"
                @mousedown.stop="handleKeyframeMouseDown($event, track.id, keyframe)"
              />
            </g>
          </g>
        </g>

        <!-- 3. Cabezal de reproducción (Playhead) -->
        <line 
          :x1="playheadX" 
          y1="0" 
          :x2="playheadX" 
          :y2="totalHeight" 
          stroke="#E53935" 
          stroke-width="2" 
          class="playhead"
        />
      </svg>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

const store = useComicStore();

// --- Constantes de dimensionamiento ---
const HEADER_HEIGHT = 24;
const TRACK_HEIGHT = 40;
const LAYER_INFO_WIDTH = 200; // Ancho del panel de nombres de capa

// --- Referencias del DOM ---
const scrollWrapper = ref(null);

// --- Datos del Store ---
const tracks = computed(() => store.timeline.tracks);
const zoomLevel = computed(() => store.zoomLevel);
const playheadPosition = computed(() => store.timeline.playheadPosition);
const totalDuration = computed(() => store.timeline.totalDuration);

// --- Propiedades Calculadas para Renderizado ---
const pixelsPerSecond = computed(() => 50 * zoomLevel.value);
const totalWidth = computed(() => totalDuration.value * pixelsPerSecond.value);
const totalHeight = computed(() => tracks.value.length * TRACK_HEIGHT + HEADER_HEIGHT);

const playheadX = computed(() => playheadPosition.value * pixelsPerSecond.value);

const timeMarkers = computed(() => {
  const markers = [];
  const interval = pixelsPerSecond.value > 25 ? 1 : 5; // Muestra cada segundo o cada 5 segundos
  for (let i = 0; i <= totalDuration.value; i += interval) {
    markers.push({ time: i, x: i * pixelsPerSecond.value });
  }
  return markers;
});

// --- Lógica de Interacción ---
const handleTimelineInteraction = (event) => {
  const svgRect = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - svgRect.left;
  
  const newTime = Math.max(0, x / pixelsPerSecond.value);
  store.setPlayheadPosition(newTime);

  const onMouseMove = (moveEvent) => {
    const newX = moveEvent.clientX - svgRect.left;
    const newTime = Math.max(0, newX / pixelsPerSecond.value);
    store.setPlayheadPosition(newTime);
  };

  const onMouseUp = () => {
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);
  };

  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
};

const handleKeyframeMouseDown = (event, trackId, keyframe) => {
  const initialMouseX = event.clientX;
  const initialStartTime = keyframe.startTime;

  const onMouseMove = (moveEvent) => {
    const deltaX = moveEvent.clientX - initialMouseX;
    const deltaTime = deltaX / pixelsPerSecond.value;
    const newStartTime = Math.max(0, initialStartTime + deltaTime);
    
    // Aquí podrías añadir lógica de "snapping" a la rejilla si quieres

    store.updateKeyframeTime(trackId, keyframe.id, newStartTime);
  };

  const onMouseUp = () => {
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);
  };

  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
};

// --- Lógica de Reproducción ---
const isPlaying = computed(() => store.isPlaying);
let animationFrameId = null;
let lastTimestamp = 0;

const animationLoop = (timestamp) => {
  if (!isPlaying.value) return;

  if (lastTimestamp === 0) {
    lastTimestamp = timestamp;
  }

  const deltaTime = (timestamp - lastTimestamp) / 1000; // en segundos
  lastTimestamp = timestamp;

  let newPosition = store.timeline.playheadPosition + deltaTime;

  if (newPosition >= totalDuration.value) {
    newPosition = 0; // Reiniciar al final
    store.togglePlayback(); // Detener la reproducción
  }

  store.setPlayheadPosition(newPosition);
  updateCharacterStates(newPosition);

  animationFrameId = requestAnimationFrame(animationLoop);
};

const getMouthShapeForWord = (word) => {
  const lowerWord = word.toLowerCase();
  if (lowerWord.includes('a')) return 'a';
  if (lowerWord.includes('o')) return 'o';
  if (lowerWord.includes('u')) return 'u';
  if (lowerWord.includes('e')) return 'e';
  if (lowerWord.includes('i')) return 'i';
  return 'closed';
};

const updateCharacterStates = (currentTime) => {
  const mouthShapes = {};
  for (const track of store.timeline.tracks) {
    if (track.type === 'audio' && track.characterId) {
      for (const keyframe of track.keyframes) {
        if (currentTime >= keyframe.startTime && currentTime <= keyframe.startTime + keyframe.duration) {
          let currentWord = null;
          if (keyframe.words) {
            // Encontrar la palabra actual basado en el tiempo
            const timeIntoKeyframe = currentTime - keyframe.startTime;
            for (let i = keyframe.words.length - 1; i >= 0; i--) {
              if (timeIntoKeyframe >= keyframe.words[i].time) {
                currentWord = keyframe.words[i].text;
                break;
              }
            }
          }
          mouthShapes[track.characterId] = currentWord ? getMouthShapeForWord(currentWord) : 'a'; // Default a 'a' si está hablando pero no hay palabra
          break; 
        }
      }
    }
  }
  store.setCharacterMouthShapes(mouthShapes);
};

watch(playheadPosition, (newPosition) => {
  if (!isPlaying.value) {
    updateCharacterStates(newPosition);
  }
});

watch(isPlaying, (playing) => {
  if (playing) {
    lastTimestamp = 0; // Resetear para el cálculo del delta
    animationFrameId = requestAnimationFrame(animationLoop);
  } else {
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }
});

</script>

<style scoped>
.timeline-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  border: 1px solid #222;
}

.controls {
  flex-shrink: 0;
}

.timeline-scroll-wrapper {
  display: flex;
  overflow-x: auto;
  position: relative;
}

.layers-panel {
  width: 200px;
  flex-shrink: 0;
  padding-top: calc(v-bind(HEADER_HEIGHT) * 1px); /* Alinea con las pistas */
  border-right: 2px solid #222;
}

.layer-info {
  height: calc(v-bind(TRACK_HEIGHT) * 1px);
  display: flex;
  align-items: center;
  padding: 0 12px;
  font-size: 0.8rem;
  border-bottom: 1px solid #555;
  background-color: #4f4f4f;
}

.layers-panel .layer-info:nth-child(even) {
    background-color: #424242;
}

.timeline-svg {
  display: block;
}

.keyframe {
  cursor: ew-resize;
  transition: fill 0.15s ease;
}

.keyframe:hover {
  fill: #64B5F6;
}

.playhead {
  pointer-events: none; /* Para que no interfiera con los clics */
}
</style>