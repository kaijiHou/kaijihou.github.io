<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { PhSpeakerHigh, PhWaveform } from '@phosphor-icons/vue'

// Local, non-musical ambience. No download, autoplay or microphone access.
const available = window.AudioContext || window.webkitAudioContext
const playing = ref(false)
const pending = ref(false)
const failed = ref(false)
let context
function release() {
  context?.close().catch(() => {})
  context = null
  playing.value = false
}
async function toggle() {
  if (playing.value) return release()
  pending.value = true
  failed.value = false
  try {
    const audio = context = new available()
    await audio.resume()
    if (audio !== context) return
    const buffer = audio.createBuffer(2, 6 * audio.sampleRate, audio.sampleRate)
    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
      const samples = buffer.getChannelData(channel)
      let low = 0
      for (let i = 0; i < samples.length; i++) {
        const noise = Math.random() * 2 - 1
        low = low * .97 + noise * .03
        samples[i] = low * .42 + noise * .024
      }
    }
    const rain = audio.createBufferSource()
    rain.buffer = buffer
    rain.loop = true
    const gain = audio.createGain()
    gain.gain.setValueAtTime(0, audio.currentTime)
    gain.gain.linearRampToValueAtTime(.58, audio.currentTime + .65)
    rain.connect(gain).connect(audio.destination)
    rain.start()
    playing.value = true
  } catch {
    failed.value = true
    release()
  } finally {
    pending.value = false
  }
}
onBeforeUnmount(release)
</script>

<template>
  <button v-if="available" class="rain" :disabled="pending" :aria-pressed="playing"
    :title="playing ? '关闭雨声' : '聆听雨声'" :aria-label="playing ? '关闭雨声' : '聆听雨声'" @click="toggle">
    <component :is="playing ? PhSpeakerHigh : PhWaveform" :size="32" weight="bold" />
    <small v-if="failed" role="status">雨声暂不可用</small>
  </button>
</template>

<style scoped>
.rain { background: none; padding: 0; color: #ffe6cb; border: 0; display: grid; place-items: center; min-width: 40px; min-height: 44px; position: relative; filter: drop-shadow(0 0 6px #ffae6077); }
.rain[aria-pressed=true] { color: #ffda87; }
small { white-space: nowrap; position: absolute; top: 100%; }
</style>
