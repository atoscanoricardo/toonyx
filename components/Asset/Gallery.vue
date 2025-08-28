<template>
  <div>
    <h2 class="text-lg font-bold mb-4">Assets</h2>
    <img
      src="~/assets/placeholder.svg"
      alt="Placeholder Asset"
      draggable="true"
      @dragstart="handleDragStart('image', '~/assets/placeholder.svg')"
      class="cursor-pointer"
    />
    <div
      draggable="true"
      @dragstart="handleDragStart('character', null)"
      class="cursor-pointer p-2 bg-gray-300 rounded mt-2"
    >
      Character
    </div>
  </div>
</template>

<script setup>
const handleDragStart = (type, src) => {
  event.dataTransfer.setData("text/plain", type);
  if (src) {
    event.dataTransfer.setData("asset-src", src);
  }
};
</script>
