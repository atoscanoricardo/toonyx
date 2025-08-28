<template>
  <div ref="container" @drop="handleDrop" @dragover.prevent>
    {{ items }}
    <component
      v-for="item in items"
      :key="item.id"
      :is="item.component"
      :config="item.config"
      :isTalking="isTalking(item)"
    />
  </div>
</template>

<script setup>
import VImage from "vue-konva";

const store = useComicStore();
const container = ref(null);
const stageSize = ref({ width: 0, height: 0 });

const items = computed(() => store.panels);
const isPlaying = computed(() => store.isPlaying);

const isTalking = (item) => {
  return (
    isPlaying.value && item.component === Character && store.audios.length > 0
  );
};

const handleResize = () => {
  if (container.value) {
    stageSize.value = {
      width: container.value.offsetWidth,
      height: container.value.offsetHeight,
    };
  }
};

const handleDrop = (e) => {
  e.preventDefault();
  const type = e.dataTransfer.getData("text/plain");

  if (type === "image") {
    const assetSrc = e.dataTransfer.getData("asset-src");
    const image = new window.Image();
    image.src = assetSrc;
    image.onload = () => {
      const newItem = {
        id: Date.now(),
        component: markRaw(VImage),
        config: {
          image: image,
          x: e.offsetX,
          y: e.offsetY,
          width: 100,
          height: 100,
          draggable: true,
        },
      };
      store.addItem(newItem);
    };
  } else if (type === "character") {
    const newItem = {
      id: Date.now(),
      component: markRaw(Character),
      config: {
        x: e.offsetX,
        y: e.offsetY,
        draggable: true,
      },
    };
    store.addItem(newItem);
  }
};

onMounted(() => {
  handleResize();
  window.addEventListener("resize", handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
});
</script>
