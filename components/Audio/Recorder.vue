<template>
  <div>
    <div v-if="selectedCharacter" class="mb-2">
      <p class="text-caption">Grabando para:</p>
      <p class="font-weight-bold">{{ selectedCharacter.name }}</p>
    </div>
    <v-btn 
      @click="toggleRecording" 
      :color="isRecording ? 'red' : 'primary'"
      :disabled="!selectedCharacter && !isRecording"
      block
    >
      {{ isRecording ? "Detener Grabación" : "Grabar para Personaje" }}
    </v-btn>
    <p v-if="!selectedCharacter" class="text-caption text-amber mt-2">Selecciona un personaje para poder grabar.</p>
    
    <div v-if="audioURL" class="mt-4">
      <p class="text-caption">Última grabación:</p>
      <audio :src="audioURL" controls class="w-100"></audio>
      <p v-if="transcriptPreview" class="text-caption mt-2">{{ transcriptPreview }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue';

const store = useComicStore();
const isRecording = ref(false);
const audioURL = ref(null);
const transcriptPreview = ref("");
const words = ref([]);
let mediaRecorder;
let audioChunks = [];
let recognition;
let recordingStartTime = 0;

const selectedCharacter = computed(() => {
  return store.characters.find(c => c.id === store.selectedCharacterId);
});

const toggleRecording = async () => {
  if (isRecording.value) {
    if (mediaRecorder) mediaRecorder.stop();
    if (recognition) recognition.stop();
    isRecording.value = false;
  } else {
    if (!selectedCharacter.value) return;

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);
    audioChunks = [];
    words.value = [];
    transcriptPreview.value = "";

    mediaRecorder.ondataavailable = (event) => {
      audioChunks.push(event.data);
    };

    mediaRecorder.onstop = () => {
      const audioBlob = new Blob(audioChunks, { type: "audio/wav" });
      const url = URL.createObjectURL(audioBlob);
      audioURL.value = url;

      const audio = new Audio(url);
      audio.onloadedmetadata = () => {
        store.addAudio({
          url: url,
          words: words.value,
          duration: audio.duration,
        });
      };
    };

    mediaRecorder.start();
    recordingStartTime = Date.now();
    isRecording.value = true;
    startSpeechRecognition();
  }
};

const startSpeechRecognition = () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    console.warn("Speech Recognition not supported.");
    return;
  }
  recognition = new SpeechRecognition();
  recognition.lang = "es-ES";
  recognition.continuous = true;
  recognition.interimResults = true;

  let lastTranscript = '';

  recognition.onresult = (event) => {
    let interimTranscript = '';
    for (let i = event.resultIndex; i < event.results.length; ++i) {
      interimTranscript += event.results[i][0].transcript;
    }
    transcriptPreview.value = interimTranscript;

    if (event.results[event.results.length - 1].isFinal) {
        const finalTranscript = event.results[event.results.length - 1][0].transcript.trim();
        const newWords = finalTranscript.substring(lastTranscript.length).trim().split(' ');
        const timestamp = (Date.now() - recordingStartTime) / 1000;

        newWords.forEach(word => {
            if(word) words.value.push({ text: word, time: timestamp });
        });
        lastTranscript = finalTranscript + ' ';
    }
  };
  
  recognition.start();
};
</script>

<style scoped>
.w-100 {
  width: 100%;
}
</style>
