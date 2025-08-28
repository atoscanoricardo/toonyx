<template>
  <div>
    Playback
    <v-btn @click="togglePlayback">
      {{ isPlaying ? "Pause" : "Play" }}
    </v-btn>
  </div>
</template>

<script setup>
import { animate } from "animejs";
const store = useComicStore();
const isPlaying = computed(() => store.isPlaying);
// let animation;

const togglePlayback = () => {
  store.togglePlayback();
};

watch(isPlaying, (newValue) => {
  if (newValue) {
    animation = animate({
      targets: store.timeline,
      playheadPosition: 1000,
      easing: "linear",
      duration: 5000,
      update: (anim) => {
        store.setPlayheadPosition(anim.currentTime);
      },
      complete: () => {
        store.togglePlayback();
      },
    });
  } else {
    if (animation) {
      animation.pause();
    }
  }
});
</script>
