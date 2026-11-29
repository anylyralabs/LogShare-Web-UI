export interface AnnouncementConfig {
  id: string
  title: string
  content: string
  links: Array<{
    label: string
    url: string
    icon: string
    color: string
  }>
  importantText?: string
}

export const announcementConfig: AnnouncementConfig = {
  id: '20261015_entity_rename_notice',
  title: '关于 柠泽资源站 停止运营通知',
  content:
    '尽管万分不舍，我们仍不得不遗憾地宣布：柠泽资源站（miawa.cn）已于2026年11月28日凌晨正式关闭。\n柠泽资源站自2025年11月4日成立以来，持续为 Minecraft 社区分担启动器下载压力，累计接收社区赞助1250元，累计分担下载流量170TB有余，承载超150万次下载。我们始终相信，用户选择我们，便是信任我们。感谢所有人一路以来的支持与陪伴！\n山高路远，有缘再见。',
  links: [
    {
      label: '我知道了',
      url: '#',
      icon: 'Github',
      color: 'blue'
    }
  ]
}

export interface LogUpdateConfig {
  logId: string
  title: string
  description: string
}

export const logUpdateConfigs: LogUpdateConfig[] = [
  {
    logId: 'example-log-id',
    title: '日志已更新',
    description: '您关注的日志有新的更新，点击查看详情。'
  }
]

export const localStorageKeys = {
  announcementShown: 'ann_shown_v2',
  logUpdateShown: 'log_upd_shown_',
  lastAnnouncementId: 'last_ann_id'
} as const

export function getLogUpdateShownKey(logId: string): string {
  return `${localStorageKeys.logUpdateShown}${logId}`
}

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

export function hasSeenLogUpdate(logId: string): boolean {
  if (typeof localStorage === 'undefined') return true
  return localStorage.getItem(getLogUpdateShownKey(logId)) === 'true'
}

export function markLogUpdateAsSeen(logId: string): void {
  if (typeof localStorage === 'undefined') return
  localStorage.setItem(getLogUpdateShownKey(logId), 'true')
}

export function resetAnnouncement(): void {
  if (typeof localStorage === 'undefined') return
  localStorage.removeItem(localStorageKeys.announcementShown)
  localStorage.removeItem(localStorageKeys.lastAnnouncementId)
}

export function resetLogUpdate(logId: string): void {
  if (typeof localStorage === 'undefined') return
  localStorage.removeItem(getLogUpdateShownKey(logId))
}
