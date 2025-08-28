import { defineStore } from "pinia";

// No importar AudioManager aquí para seguridad en SSR

// --- Interfaces para la estructura de la línea de tiempo ---
interface Keyframe {
  id: string;
  startTime: number; // en segundos
  duration: number; // en segundos
  words?: { text: string, time: number }[]; // Opcional, para pistas de audio
}

interface Track {
  id: string;
  type: 'audio' | 'animation' | 'text';
  name: string;
  keyframes: Keyframe[];
  characterId?: string; // Opcional, para asociar una pista a un personaje
}

interface Timeline {
  tracks: Track[];
  playheadPosition: number; // en segundos
  totalDuration: number; // en segundos
}

// --- Interfaces para los elementos del comic ---
interface PanelItem {
  id: string;
}

interface AudioData {
  url: string;
  duration: number;
}

interface Character {
  id: string;
  name: string;
  x: number;
  y: number;
  // Más propiedades como color, ropa, etc. irán aquí
}

export const useComicStore = defineStore("comic", {
  state: () => ({
    panels: [] as PanelItem[],
    characters: [] as Character[],
    audios: [] as AudioData[],
    timeline: {
      tracks: [
        // --- Mock Data ---
        {
          id: 'track-1',
          type: 'audio',
          name: 'Personaje 1 (Audio)',
          keyframes: [
            { id: 'kf-audio-1', startTime: 0.5, duration: 2.5 },
          ],
        },
        {
          id: 'track-2',
          type: 'text',
          name: 'Personaje 1 (Texto)',
          keyframes: [
            { id: 'kf-text-1', startTime: 0.5, duration: 2.5 },
          ],
        },
        {
          id: 'track-3',
          type: 'animation',
          name: 'Personaje 1 (Animación)',
          keyframes: [
            { id: 'kf-anim-1', startTime: 1, duration: 1 },
            { id: 'kf-anim-2', startTime: 2.5, duration: 0.5 },
          ],
        },
        {
          id: 'track-4',
          type: 'audio',
          name: 'Música de fondo',
          keyframes: [
            { id: 'kf-music-1', startTime: 0, duration: 5 },
          ],
        }
      ],
      playheadPosition: 0,
      totalDuration: 30, // Duración total de la escena en segundos
    } as Timeline,
    selectedCharacterId: null as string | null,
    characterMouthShapes: {} as Record<string, string>,
    isPlaying: false,
    zoomLevel: 1,
    audioManager: null as any | null,
  }),
  actions: {
    async initAudioManager() {
      if (typeof window !== "undefined" && !this.audioManager) {
        const { AudioManager } = await import("~/utils/audioManager");
        this.audioManager = new AudioManager();
      }
    },
    addItem(item: any) {
      this.panels.push(item);
    },
    addAudio(audioData: { url: string, duration: number, words: { text: string, time: number }[] }) {
      this.audios.push(audioData);
      if (this.audioManager) {
        this.audioManager.loadAudio(audioData.url);
      }

      // --- Lógica para crear una NUEVA capa por cada audio ---
      const newTrackId = `track-${Date.now()}`;
      const selectedCharacter = this.characters.find(c => c.id === this.selectedCharacterId);

      const newTrack: Track = {
        id: newTrackId,
        type: 'audio',
        name: selectedCharacter ? `${selectedCharacter.name} (Audio)` : `Audio ${this.timeline.tracks.length + 1}`,
        characterId: selectedCharacter?.id,
        keyframes: [
          {
            id: `kf-${newTrackId}`,
            startTime: this.timeline.playheadPosition, // Inicia en la posición actual del cabezal
            duration: audioData.duration,
            words: audioData.words,
          },
        ],
      };

      this.timeline.tracks.push(newTrack);
    },
    togglePlayback() {
      this.isPlaying = !this.isPlaying;
      // La lógica de reproducción se manejará en el componente Timeline
    },
    setPlayheadPosition(position: number) {
      this.timeline.playheadPosition = position;
    },
    zoomIn() {
      this.zoomLevel = Math.min(this.zoomLevel * 1.25, 8);
    },
    zoomOut() {
      this.zoomLevel = Math.max(this.zoomLevel / 1.25, 0.25);
    },
    updateKeyframeTime(trackId: string, keyframeId: string, newStartTime: number) {
      const track = this.timeline.tracks.find(t => t.id === trackId);
      if (track) {
        const keyframe = track.keyframes.find(k => k.id === keyframeId);
        if (keyframe) {
          keyframe.startTime = newStartTime;
        }
      }
    },
    addCharacter() {
      const characterCount = this.characters.length;
      const newCharacter: Character = {
        id: `char-${Date.now()}`,
        name: `Personaje ${characterCount + 1}`,
        x: 100 + (characterCount * 50),
        y: 150,
      };
      this.characters.push(newCharacter);
    },
    setSelectedCharacter(characterId: string | null) {
      this.selectedCharacterId = characterId;
    },
    updateCharacterProperty(characterId: string, property: keyof Character, value: any) {
      const character = this.characters.find(c => c.id === characterId);
      if (character) {
        (character as any)[property] = value;
      }
    },
    setCharacterMouthShapes(shapes: Record<string, string>) {
      this.characterMouthShapes = shapes;
    },
  },
});