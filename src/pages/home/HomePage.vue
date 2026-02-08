<script setup>
import DashboardHeader from './components/DashboardHeader.vue'
import AttendanceCard from './components/AttendanceCard.vue'
import DailyStatistics from './components/DailyStatistics.vue'
import RecentActivity from './components/RecentActivity.vue'
import BottomNavigation from './components/BottomNavigation.vue'
</script>

<template>
    <div class="bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white min-h-[100dvh] pb-24"
      style="padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 6rem);">
    <!-- Header -->
    <DashboardHeader />

    <!-- Main Content -->
    <main class="px-4 py-2 space-y-6">
      <!-- Date Display -->
      <div class="space-y-1">
        <p class="text-sm font-medium text-blue-600">Monday, 24 May 2024</p>
        <h2 class="text-2xl font-bold tracking-tight">Dashboard Summary</h2>
      </div>

      <!-- Attendance Card -->
      <AttendanceCard />

      <!-- Daily Statistics -->
      <DailyStatistics />

      <!-- Recent Activity -->
      <RecentActivity />
    </main>

    <!-- Bottom Navigation -->
    <BottomNavigation />
  </div>
</template>
