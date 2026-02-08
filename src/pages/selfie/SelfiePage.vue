<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'
import LoadingOverlay from './components/LoadingOverlay.vue'

const router = useRouter()
const videoRef = ref(null)
const canvasRef = ref(null)
const currentTime = ref('')
const currentDate = ref('')
const cameraActive = ref(false)
const isFrontCamera = ref(true)
const gpsLocked = ref(true)
const faceCaptured = ref(null)
const loading = ref(false)

const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  })
  currentDate.value = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).toUpperCase()
}

const startCamera = async () => {
  try {
    const constraints = {
      video: {
        facingMode: isFrontCamera.value ? 'user' : 'environment',
        width: { ideal: 1280 },
        height: { ideal: 720 }
      }
    }
    
    const stream = await navigator.mediaDevices.getUserMedia(constraints)
    if (videoRef.value) {
      videoRef.value.srcObject = stream
      // mute video to allow autoplay in some browsers
      try { videoRef.value.muted = true } catch (e) {}
      cameraActive.value = true
    }
  } catch (error) {
    console.error('Error accessing camera:', error)
    alert('Camera access denied. Please enable camera permissions.')
  }
}

const stopCamera = () => {
  if (videoRef.value && videoRef.value.srcObject) {
    const tracks = videoRef.value.srcObject.getTracks()
    tracks.forEach(track => track.stop())
    cameraActive.value = false
  }
}

const capturePhoto = () => {
  if (!videoRef.value || !canvasRef.value) return

  const video = videoRef.value
  const canvas = canvasRef.value
  const context = canvas.getContext('2d')

  // set canvas size to video size for best quality
  const width = video.videoWidth || video.clientWidth || 1280
  const height = video.videoHeight || video.clientHeight || 720
  canvas.width = width
  canvas.height = height

  // draw the video frame to canvas
  context.save()
  try {
    if (isFrontCamera.value) {
      // mirror horizontally so captured image matches preview
      context.translate(width, 0)
      context.scale(-1, 1)
    }
    context.drawImage(video, 0, 0, width, height)
  } catch (err) {
    console.error('Error drawing video to canvas:', err)
  }
  context.restore()

  // export image
  try {
    faceCaptured.value = canvas.toDataURL('image/jpeg', 0.92)
    console.log('Photo captured:', faceCaptured.value)
  } catch (err) {
    console.error('Error exporting image:', err)
  }
}

const flipCamera = async () => {
  stopCamera()
  isFrontCamera.value = !isFrontCamera.value
  await new Promise(resolve => setTimeout(resolve, 300))
  await startCamera()
}

const selectFromGallery = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.onchange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        faceCaptured.value = event.target.result
        console.log('Image selected from gallery:', faceCaptured.value)
      }
      reader.readAsDataURL(file)
    }
  }
  input.click()
}

const goBack = () => {
  stopCamera()
  router.push({ name: 'home' })
}

const submitPhoto = async () => {
  // show blocking loading overlay for 2s
  loading.value = true
  try {
    // simulate upload / processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log('Photo submitted')
    // after successful submit, clear captured image and optionally navigate
    faceCaptured.value = null
    // optionally: router.push({ name: 'home' })
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  updateTime()
  const timeInterval = setInterval(updateTime, 1000)
  startCamera()
  
  return () => {
    clearInterval(timeInterval)
  }
})

onUnmounted(() => {
  stopCamera()
})
</script>

<template>
  <div class="relative h-screen w-full bg-slate-900 overflow-hidden">
    <!-- Camera Viewport -->
    <div class="absolute inset-0 z-0">
        <video
          ref="videoRef"
          autoplay
          playsinline
          muted
          class="w-full h-full object-cover bg-black"
        />
    </div>

    <!-- Canvas for capturing (hidden) -->
    <canvas ref="canvasRef" class="hidden" width="1280" height="720" />

    <!-- Face Guide Overlay -->
    <div v-if="cameraActive" class="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
      <div class="relative w-[280px] h-[380px] rounded-[140px/190px] border-4 border-blue-600/60">
        <!-- Background darkening -->
        <div class="absolute inset-0 rounded-[140px/190px] shadow-2xl" style="box-shadow: 0 0 0 9999px rgba(16, 22, 34, 0.4)"></div>

        <!-- Corner marks -->
        <div class="absolute -top-2 -left-2 w-8 h-8 border-t-4 border-l-4 border-blue-600 rounded-tl-lg"></div>
        <div class="absolute -top-2 -right-2 w-8 h-8 border-t-4 border-r-4 border-blue-600 rounded-tr-lg"></div>
        <div class="absolute -bottom-2 -left-2 w-8 h-8 border-b-4 border-l-4 border-blue-600 rounded-bl-lg"></div>
        <div class="absolute -bottom-2 -right-2 w-8 h-8 border-b-4 border-r-4 border-blue-600 rounded-br-lg"></div>
      </div>
    </div>

    <!-- Top App Bar -->
    <div v-if="cameraActive" class="absolute top-0 left-0 right-0 z-30 p-4 pt-12 bg-gradient-to-b from-black/60 to-transparent">
      <div class="flex items-center justify-between">
        <!-- Back Button -->
        <button
          @click="goBack"
          class="w-10 h-10 flex items-center justify-center bg-black/30 backdrop-blur-md rounded-full text-white hover:bg-black/50 transition-colors"
        >
          <Icon icon="mdi:arrow-left" class="text-xl" />
        </button>

        <!-- GPS Status -->
        <div class="bg-black/30 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 border border-white/10">
          <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span class="text-xs font-semibold tracking-wide uppercase text-green-400">GPS LOCKED</span>
        </div>

        <!-- Info Button -->
        <button class="w-10 h-10 flex items-center justify-center bg-black/30 backdrop-blur-md rounded-full text-white hover:bg-black/50 transition-colors">
          <Icon icon="mdi:information-outline" class="text-xl" />
        </button>
      </div>
    </div>

    <!-- Status HUD -->
    <div v-if="cameraActive" class="absolute top-32 left-0 right-0 z-30 flex flex-col items-center gap-3">
      <div class="bg-black/40 backdrop-blur-lg rounded-2xl p-4 border border-white/10 flex flex-col items-center min-w-[200px]">
        <h2 class="text-green-400 text-sm font-bold leading-tight flex items-center gap-1.5">
          <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          GPS Status: Within Radius
        </h2>
        <h1 class="text-white text-3xl font-bold tracking-tighter mt-1">{{ currentTime }}</h1>
        <p class="text-white/60 text-[10px] uppercase tracking-[0.1em] mt-1">{{ currentDate }}</p>
      </div>
    </div>

    <!-- Bottom Controls -->
    <div v-if="cameraActive" class="absolute bottom-0 left-0 right-0 z-30 pb-12 pt-10 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col items-center">
      <!-- Instruction Text -->
      <p class="text-white/90 text-sm font-medium mb-6 backdrop-blur-sm px-4 py-1 rounded-full">
        Position your face within the frame
      </p>

      <!-- Control Buttons -->
      <div class="flex items-center justify-center gap-12 w-full px-8">
        <!-- Gallery Button -->
        <button
          @click="selectFromGallery"
          class="flex flex-col items-center gap-1 hover:scale-110 transition-transform"
        >
          <div class="size-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <Icon icon="mdi:image-multiple" class="text-2xl" />
          </div>
        </button>

        <!-- Main Capture Button -->
        <div class="relative">
          <div class="absolute inset-0 rounded-full border-4 border-blue-600/30 scale-125 animate-pulse"></div>
          <button
            @click="capturePhoto"
            class="size-20 rounded-full bg-white flex items-center justify-center border-[6px] border-blue-600/20 shadow-2xl shadow-blue-600/50 active:scale-95 transition-transform hover:shadow-2xl hover:shadow-blue-600/70"
          >
            <div class="size-16 rounded-full border-2 border-slate-900/10 flex items-center justify-center bg-white">
              <Icon icon="mdi:camera" class="text-slate-900 text-3xl" />
            </div>
          </button>
        </div>

        <!-- Flip Camera Button -->
        <button
          @click="flipCamera"
          class="flex flex-col items-center gap-1 hover:scale-110 transition-transform"
        >
          <div class="size-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <Icon icon="mdi:camera-flip" class="text-2xl" />
          </div>
        </button>
      </div>

      <!-- iOS Home Indicator Spacing -->
      <div class="mt-8 h-1 w-32 bg-white/30 rounded-full"></div>
    </div>

    <!-- Captured Image Preview (overlaid) -->
    <div v-if="faceCaptured" class="absolute inset-0 z-40 bg-black/80 flex flex-col items-center justify-center gap-4">
      <img :src="faceCaptured" alt="Captured selfie" class="h-64 w-64 rounded-2xl object-cover border-4 border-blue-600" />
      <div class="flex gap-3">
        <button
          @click="faceCaptured = null"
          class="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-full font-semibold transition-colors"
        >
          Retake
        </button>
        <button
          @click="submitPhoto"
          :disabled="loading"
          class="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-full font-semibold transition-colors flex items-center gap-2"
        >
          <Icon icon="mdi:check" />
          Submit
        </button>
      </div>
    </div>
    <!-- Loading overlay component -->
    <LoadingOverlay :show="loading" />
  </div>
</template>

<style scoped>
video {
  transform: scaleX(-1);
}
</style>
