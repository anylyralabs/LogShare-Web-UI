export interface AnnouncementConfig {
  id: string
  title: string
  content: string
  importantText?: string
}

export const announcementConfig: AnnouncementConfig = {
  id: '20261129_miawa_shutdown_notice',
  title: '关于柠泽资源站停止运营的通知',
  content:
    '尽管万分不舍，我们仍不得不遗憾地宣布：柠泽资源站（miawa.cn）已于2026年11月28日凌晨正式关闭。\n柠泽资源站自2025年11月4日成立以来，持续为 Minecraft 社区分担启动器下载压力，累计接收社区赞助 1250 元，累计分担下载流量 170 TB 有余，承载超过 150 万次下载。我们始终相信，用户选择我们，便是信任我们。感谢所有人一路以来的支持与陪伴！\n山高路远，有缘再见。'
}

export const localStorageKeys = {
  announcementShown: 'ann_shown_v2',
  lastAnnouncementId: 'last_ann_id'
} as const

export function hasSeenAnnouncement(): boolean {
  if (typeof localStorage === 'undefined') return true
  const lastSeen = localStorage.getItem(localStorageKeys.lastAnnouncementId)
  const currentId = announcementConfig.id
  return (
    lastSeen === currentId && localStorage.getItem(localStorageKeys.announcementShown) === 'true'
  )
}

export function markAnnouncementAsSeen(): void {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(localStorageKeys.announcementShown, 'true')
  localStorage.setItem(localStorageKeys.lastAnnouncementId, announcementConfig.id)
}

export function resetAnnouncement(): void {
  if (typeof localStorage === 'undefined') return
  localStorage.removeItem(localStorageKeys.announcementShown)
  localStorage.removeItem(localStorageKeys.lastAnnouncementId)
}
