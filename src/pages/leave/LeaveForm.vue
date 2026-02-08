<script setup>
import { reactive } from 'vue'

const form = reactive({
  type: '',
  startDate: '',
  endDate: '',
  reason: ''
})
</script>

<template>
  <form class="space-y-4 text-slate-200">
    <!-- Type -->
    <div class="space-y-1">
      <label class="text-sm font-medium text-slate-300">Type of Leave</label>
      <select
        v-model="form.type"
        class="w-full bg-slate-800 text-slate-200 rounded-lg p-3"
      >
        <option value="">Select category...</option>
        <option value="sick">sakit</option>
        <option value="vacation">izin</option>
        <option value="personal">cuti</option>
      </select>
    </div>

    <!-- Dates -->
    <div class="grid grid-cols-2 gap-3">
      <div>
        <label class="text-xs text-slate-400">Start Date</label>
        <input
          v-model="form.startDate"
          type="date"
          class="w-full bg-slate-800 text-slate-200 rounded-lg p-3"
        />
      </div>
      <div>
        <label class="text-xs text-slate-400">End Date</label>
        <input
          v-model="form.endDate"
          type="date"
          class="w-full bg-slate-800 text-slate-200 rounded-lg p-3"
        />
      </div>
    </div>

    <!-- Reason -->
    <div>
      <label class="text-sm font-medium text-slate-300">Reason for Leave</label>
      <textarea
        v-model="form.reason"
        maxlength="250"
        rows="5"
        class="w-full bg-slate-800 text-slate-200 rounded-lg p-3 resize-none"
        placeholder="Provide a brief explanation for your request..."
      ></textarea>
      <div class="text-xs text-slate-400 text-right mt-1">
        {{ form.reason.length }} / 250
      </div>
    </div>

    <!-- Submit (logic nanti di luar) -->
    <div class="sticky bottom-0 bg-gradient-to-t from-slate-900 to-transparent pt-4 pb-6 mt-4">
      <button
        type="button"
        class="w-full bg-blue-600 text-white py-4 rounded-full font-bold"
      >
        Submit Request
      </button>
    </div>
  </form>
</template>
