<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { Icon } from '@iconify/vue'


const router = useRouter()

const videoRef = ref(null)
const canvasRef = ref(null)

const currentTime = ref('')
const currentDate = ref('')

const cameraActive = ref(false)
const videoReady = ref(false)
const isFrontCamera = ref(true)

const faceCaptured = ref(null)
const loading = ref(false)

/* ================= TIME ================= */
const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })
  currentDate.value = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).toUpperCase()
}

/* ================= CAMERA ================= */
const startCamera = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: isFrontCamera.value ? 'user' : 'environment',
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
    })

    if (videoRef.value) {
      videoRef.value.srcObject = stream
      videoRef.value.muted = true

      videoRef.value.onloadedmetadata = () => {
        videoRef.value.play()
        cameraActive.value = true
        videoReady.value = true
      }
    }
  } catch (err) {
    alert('Camera permission denied')
    console.error(err)
  }
}

const stopCamera = () => {
  if (videoRef.value?.srcObject) {
    videoRef.value.srcObject.getTracks().forEach(track => track.stop())
  }
}

const capturePhoto = () => {
  if (!videoReady.value) return

  const video = videoRef.value
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')

  const width = video.videoWidth
  const height = video.videoHeight

  if (!width || !height) return

  canvas.width = width
  canvas.height = height

  ctx.save()
  ctx.translate(width, 0)
  ctx.scale(-1, 1)
  ctx.drawImage(video, 0, 0, width, height)
  ctx.restore()

  faceCaptured.value = canvas.toDataURL('image/jpeg', 0.95)
}

const flipCamera = async () => {
  stopCamera()
  videoReady.value = false
  isFrontCamera.value = !isFrontCamera.value
  await new Promise(r => setTimeout(r, 300))
  startCamera()
}

/* ================= ACTION ================= */
const submitPhoto = async () => {
  loading.value = true
  await new Promise(r => setTimeout(r, 2000))
  loading.value = false
  faceCaptured.value = null
  router.push({ name: 'home' })
}

const goBack = () => {
  stopCamera()
  router.push({ name: 'home' })
}

/* ================= LIFECYCLE ================= */
onMounted(() => {
  updateTime()
  setInterval(updateTime, 1000)
  startCamera()
})

onUnmounted(stopCamera)
</script>

<template>
  <div class="relative h-screen w-full bg-slate-900 overflow-hidden">

    <!-- CAMERA -->
    <video
      ref="videoRef"
      autoplay
      playsinline
      muted
      class="absolute inset-0 w-full h-full object-cover"
    ></video>

    <canvas ref="canvasRef" class="hidden"></canvas>

    <!-- TOP BAR -->
    <div class="absolute top-0 left-0 right-0 z-20 p-4 pt-10 flex justify-between">
      <button @click="goBack" class="size-10 bg-black/40 rounded-full flex items-center justify-center">
        <Icon icon="mdi:arrow-left" class="text-white text-xl" />
      </button>

      <div class="px-4 py-2 bg-black/40 rounded-full text-green-400 text-xs font-bold">
        GPS LOCKED
      </div>

      <div class="size-10"></div>
    </div>

    <!-- TIME -->
    <div class="absolute top-28 w-full flex justify-center z-20">
      <div class="bg-black/40 rounded-2xl px-6 py-3 text-center">
        <p class="text-green-400 text-sm font-semibold">GPS Status: Within Radius</p>
        <h1 class="text-white text-3xl font-bold">{{ currentTime }}</h1>
        <p class="text-white/60 text-xs mt-1">{{ currentDate }}</p>
      </div>
    </div>

    <!-- FACE FRAME -->
    <div class="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
      <div class="w-[280px] h-[380px] border-4 border-blue-600/60 rounded-[140px/190px]"
        style="box-shadow: 0 0 0 9999px rgba(0,0,0,.45)">
      </div>
    </div>

    <!-- BOTTOM CONTROLS -->
    <div class="absolute bottom-0 left-0 right-0 z-20 pb-12 pt-10 bg-gradient-to-t from-black/80 to-transparent">
      <p class="text-white text-sm text-center mb-6">
        Position your face within the frame
      </p>

      <div class="flex justify-center items-center gap-14">
        <button @click="flipCamera" class="size-12 bg-white/10 rounded-full flex items-center justify-center">
          <Icon icon="mdi:camera-flip" class="text-white text-2xl" />
        </button>

        <button
          @click="capturePhoto"
          :disabled="!videoReady"
          class="size-20 rounded-full bg-white flex items-center justify-center
                 border-[6px] border-blue-600/30
                 disabled:opacity-50 disabled:cursor-not-allowed
                 active:scale-95 transition"
        >
          <Icon icon="mdi:camera" class="text-slate-900 text-3xl" />
        </button>

        <div class="size-12"></div>
      </div>
    </div>

    <!-- PREVIEW -->
    <div v-if="faceCaptured" class="absolute inset-0 z-30 bg-black/80 flex flex-col items-center justify-center gap-4">
      <img :src="faceCaptured" class="w-64 h-64 rounded-2xl object-cover border-4 border-blue-600" />
      <div class="flex gap-4">
        <button @click="faceCaptured=null" class="px-6 py-3 bg-slate-600 rounded-full text-white">
          Retake
        </button>
        <button @click="submitPhoto" class="px-6 py-3 bg-blue-600 rounded-full text-white font-bold">
          Submit
        </button>
      </div>
    </div>

    <!-- <ButtomLoading :show="loading" /> -->
  </div>
</template>
