<script setup>
import { Icon } from '@iconify/vue'
</script>

<template>
  <header class="sticky top-0 z-50 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md px-4 py-4 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <div class="size-10 rounded-full bg-cover bg-center border-2 border-blue-600" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBcY2eMkiWW3Q99HS6-SKg1hgWvgmhyWHf7Nn3bk7at23ursHJBXEJ8VsXDWzeRZYPoxPhgMzNiDVFH15dup51UbMVk8GASUIe60NfuXGm2srhcRkKbH4N51Jp-HtZSJIdfCqjRdOpuuKYL055Hpcpz9Cp2b6VhpoPqOCIAhx_qWcd7zPBk80AH15vItAbaE7TTkTq-XvMpKSHQFBgT23vxlnIWxIbjIw0Iu2z88qiU5Xu7SUuveVjT8iJi8Mt3ixTfpVOJ9VGj4Aai");'></div>
      <div>
        <p class="text-xs text-slate-500 dark:text-slate-400 font-medium">Welcome back,</p>
        <h1 class="text-base font-bold leading-tight text-slate-900 dark:text-white">Alex Thompson</h1>
      </div>
    </div>
    <div class="flex gap-2">
      <button class="size-10 flex items-center justify-center rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
        <Icon icon="mdi:bell-outline" class="text-xl" />
      </button>
    </div>
  </header>
</template>
