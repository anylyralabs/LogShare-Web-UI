<script setup lang="ts">
import { onMounted, ref } from 'vue'
import AppButton from '@/components/ui/AppButton.vue'
import {
  announcementConfig,
  hasSeenAnnouncement,
  markAnnouncementAsSeen
} from '@/lib/announcementConfig'

const dialogRef = ref<HTMLDialogElement | null>(null)

const closeDialog = () => {
  dialogRef.value?.close()
}

onMounted(() => {
  if (hasSeenAnnouncement()) return
  dialogRef.value?.showModal()
})
</script>

<template>
  <dialog
    ref="dialogRef"
    class="fixed left-1/2 top-1/2 z-50 m-0 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-black/60"
    aria-labelledby="announcement-title"
    @click.self="closeDialog"
    @close="markAnnouncementAsSeen"
  >
    <div class="max-h-[85vh] overflow-y-auto p-5 sm:p-6">
      <h2 id="announcement-title" class="text-lg font-semibold text-foreground">
        {{ announcementConfig.title }}
      </h2>
      <p class="mt-3 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
        {{ announcementConfig.content }}
      </p>
      <p v-if="announcementConfig.importantText" class="mt-3 text-sm font-bold text-red-500">
        {{ announcementConfig.importantText }}
      </p>
      <AppButton class="mt-5 w-full" @click="closeDialog">我知道了</AppButton>
    </div>
  </dialog>
</template>
