import type { CompanionEmotionStatus, CompanionPageKey, CompanionStatus } from './types'

export const emotionToCompanionStatus: CompanionEmotionStatus = {
  happy: 'happy',
  calm: 'calm',
  anxious: 'anxious',
  sad: 'sad',
  angry: 'cheering',
  tired: 'tired',
}

const pageDialogues: Record<CompanionPageKey, string[]> = {
  home: ['欢迎回到你的宇宙。', '今天也一起把情绪照顾好。', '慢一点也没关系，我在这里。'],
  emotion: ['把感受写下来，它会变得更清晰。', '你不需要完美表达，真实就好。', '记录是一种温柔的整理。'],
  analytics: ['这些数据在帮你看见自己的节奏。', '趋势不会定义你，但能帮助你理解自己。', '我们一起找出更轻松的路径。'],
  timeline: ['回顾不是重复过去，而是看见成长。', '你已经走了很远。', '每一条记录都值得被看见。'],
  habits: ['微小坚持会慢慢改变整片宇宙。', '今天的一次完成，也很了不起。', '节奏比速度更重要。'],
  tasks: ['把今天变得可完成一点点。', '先做最小的一步，我陪你开始。', '完成不是冲刺，是稳定地前进。'],
  generic: ['我在你身边。', '记得给自己一点耐心。', '慢慢来，我们在同一条轨道上。'],
}

const statusDialogues: Partial<Record<CompanionStatus, string[]>> = {
  happy: ['你的光很亮，继续保持。', '这个状态很珍贵，记得记录下来。'],
  calm: ['平静是很强大的能力。', '现在的你很稳。'],
  anxious: ['先呼吸一下，我陪你慢慢拆解。', '焦虑不是失败，它只是提醒。'],
  sad: ['难过的时候，也可以被温柔接住。', '你不需要独自扛着。'],
  tired: ['先休息一下，再继续也不迟。', '疲惫时放慢节奏是勇敢。'],
  cheering: ['你已经在努力了，我看见了。', '再迈一步就很好。'],
  sleeping: ['夜晚也需要被好好照顾。', '晚安，愿你有轻松的睡眠。'],
}

export function getCompanionDialogues(page: CompanionPageKey, status: CompanionStatus) {
  const byPage = pageDialogues[page] ?? pageDialogues.generic
  const byStatus = statusDialogues[status] ?? []
  return [...byStatus, ...byPage]
}
