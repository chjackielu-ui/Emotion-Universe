import { useEffect, useMemo, useState } from 'react'
import { PageTitle } from '../../components/common'
import { Button, Card, Input, Modal, PageShell, Slider, Tag, TextArea, Toast, type ToastItem } from '../../components/ui'
import { CompanionAvatar, emotionToCompanionStatus } from '../../modules/companion'
import { EMOTION_OPTIONS, EMOTION_TAG_SUGGESTIONS, EVENT_CATEGORIES } from '../../modules/emotion/constants'
import type { EmotionEntry, EmotionKind, EventCategory } from '../../modules/emotion/types'
import { useCompanionStore, useEmotionStore } from '../../store'
import { EmotionPicker } from './components/EmotionPicker'
import { PlanetPreviewCard } from './components/PlanetPreviewCard'
import { HistoryList } from './components/HistoryList'

export function EmotionLogPage() {
  const { entries, draft, setDraft, addEntry, resetDraft, loadFromServer } = useEmotionStore()
  const companionVisible = useCompanionStore((state) => state.visible)
  const toggleCompanionVisible = useCompanionStore((state) => state.toggleVisible)
  const [selectedEntry, setSelectedEntry] = useState<EmotionEntry | null>(null)
  const [customTag, setCustomTag] = useState('')
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [errors, setErrors] = useState<Partial<Record<'emotion' | 'category' | 'note', string>>>({})
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    void loadFromServer()
  }, [loadFromServer])

  const selectedEmotionMeta = useMemo(
    () => EMOTION_OPTIONS.find((item) => item.key === draft.emotion),
    [draft.emotion],
  )

  const pushToast = (message: string, tone: ToastItem['tone']) => {
    const id = crypto.randomUUID()
    setToasts((current) => [...current, { id, message, tone }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((item) => item.id !== id))
    }, 2300)
  }

  const updateEmotion = (emotion: EmotionKind) => {
    setDraft({ ...draft, emotion })
    setErrors((current) => ({ ...current, emotion: undefined }))
  }

  const updateCategory = (category: EventCategory) => {
    setDraft({ ...draft, category })
    setErrors((current) => ({ ...current, category: undefined }))
  }

  const addTag = (tag: string) => {
    const normalized = tag.trim()
    if (!normalized || draft.tags.includes(normalized)) {
      return
    }
    setDraft({ ...draft, tags: [...draft.tags, normalized] })
    setCustomTag('')
  }

  const removeTag = (tag: string) => {
    setDraft({ ...draft, tags: draft.tags.filter((item) => item !== tag) })
  }

  const submit = async () => {
    if (submitting) return
    const nextErrors: Partial<Record<'emotion' | 'category' | 'note', string>> = {}
    if (!draft.emotion) {
      nextErrors.emotion = '先选择你当前最接近的情绪。'
    }
    if (!draft.category) {
      nextErrors.category = '选择一个事件类别，方便后续分析。'
    }
    if (draft.note.trim().length < 6) {
      nextErrors.note = '记录至少 6 个字，让系统更懂你。'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      pushToast('还有信息未完整填写', 'warning')
      return
    }

    setSubmitting(true)
    const result = await addEntry({
      emotion: draft.emotion!,
      intensity: draft.intensity,
      category: draft.category!,
      note: draft.note.trim(),
      tags: draft.tags,
      summary: draft.note.trim().slice(0, 88),
    })
    if (!result.ok) {
      pushToast(result.message ?? '保存失败', 'warning')
      setSubmitting(false)
      return
    }
    resetDraft()
    setCustomTag('')
    setErrors({})
    pushToast('情绪记录已保存到你的宇宙档案', 'success')
    setSubmitting(false)
  }

  return (
    <PageShell>
      <PageTitle title="情绪记录" description="输入今天的情绪值、触发因素和备注。" />
      <div
        className={`grid gap-4 lg:grid-cols-[1.35fr_1fr] ${
          selectedEmotionMeta ? `bg-gradient-to-br ${selectedEmotionMeta.auraClass}` : ''
        } rounded-[22px] p-1`}
      >
        <Card title="情绪记录舱" className="space-y-5">
          <section className="space-y-2">
            <p className="text-sm font-medium text-[color:var(--text-secondary)]">1) 选择当前情绪</p>
            <EmotionPicker value={draft.emotion} onChange={updateEmotion} />
            {errors.emotion ? <p className="text-xs text-amber-200">{errors.emotion}</p> : null}
          </section>

          <section className="space-y-2">
            <Slider
              label="2) 情绪强度"
              min={0}
              max={100}
              value={draft.intensity}
              onChange={(event) => setDraft({ ...draft, intensity: Number(event.target.value) })}
            />
            <p className="eu-caption">强度值用于后续趋势分析：{draft.intensity} / 100</p>
          </section>

          <section className="space-y-2">
            <p className="text-sm font-medium text-[color:var(--text-secondary)]">3) 事件类别</p>
            <div className="flex flex-wrap gap-2">
              {EVENT_CATEGORIES.map((item) => {
                const active = draft.category === item.key
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => updateCategory(item.key)}
                    className={`rounded-full border px-3 py-1.5 text-xs transition ${
                      active
                        ? 'border-indigo-300/55 bg-indigo-500/28 text-[color:var(--text-primary)]'
                        : 'border-white/20 text-[color:var(--text-secondary)] hover:border-white/35'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
            {errors.category ? <p className="text-xs text-amber-200">{errors.category}</p> : null}
          </section>

          <section className="space-y-2">
            <TextArea
              label="4) 今天发生了什么"
              placeholder="你可以写下今天最在意的一件事，以及当时的情绪和身体感受。"
              value={draft.note}
              onChange={(event) => {
                setDraft({ ...draft, note: event.target.value })
                if (errors.note) {
                  setErrors((current) => ({ ...current, note: undefined }))
                }
              }}
            />
            {errors.note ? <p className="text-xs text-amber-200">{errors.note}</p> : null}
          </section>

          <section className="space-y-3">
            <p className="text-sm font-medium text-[color:var(--text-secondary)]">5) 标签</p>
            <div className="flex flex-wrap gap-2">
              {EMOTION_TAG_SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => addTag(item)}
                  className="rounded-full border border-white/20 px-3 py-1 text-xs text-[color:var(--text-secondary)] transition hover:border-white/40 hover:text-[color:var(--text-primary)]"
                >
                  + {item}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="补充自定义标签"
                value={customTag}
                onChange={(event) => setCustomTag(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    addTag(customTag)
                  }
                }}
              />
              <Button type="button" variant="secondary" onClick={() => addTag(customTag)}>
                添加
              </Button>
            </div>
            <div className="flex min-h-8 flex-wrap gap-2">
              {draft.tags.map((tag) => (
                <Tag key={tag} tone="default" className="cursor-pointer" onClick={() => removeTag(tag)}>
                  {tag} ×
                </Tag>
              ))}
            </div>
          </section>

          <div className="flex flex-wrap gap-3">
            <Button type="button" onClick={submit} disabled={submitting}>
              提交并保存
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                resetDraft()
                setErrors({})
                setCustomTag('')
              }}
            >
              清空草稿
            </Button>
          </div>
        </Card>

        <div className="space-y-4">
          <Card title="Nova 陪伴状态" className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="eu-caption">角色显示</p>
              <Button size="sm" variant="ghost" onClick={toggleCompanionVisible}>
                {companionVisible ? '隐藏 Nova' : '显示 Nova'}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-[color:var(--text-secondary)]">Nova 会根据你的记录做轻量调整</p>
              <CompanionAvatar
                mode="embedded"
                page="emotion"
                status={draft.emotion ? emotionToCompanionStatus[draft.emotion] : 'default'}
                className="mr-20"
              />
            </div>
          </Card>
          <PlanetPreviewCard emotion={draft.emotion} intensity={draft.intensity} />
          <Card title="记录提示">
            <p className="eu-body">记录越具体，后续分析页的趋势判断和关键词统计越准确。</p>
          </Card>
        </div>
      </div>

      <Card title={`历史记录 (${entries.length})`} className="space-y-3">
        <HistoryList entries={entries} onSelect={(entry) => setSelectedEntry(entry)} />
      </Card>

      <Modal open={Boolean(selectedEntry)} title="情绪记录详情" onClose={() => setSelectedEntry(null)}>
        {selectedEntry ? (
          <div className="space-y-3">
            <p className="eu-caption">{new Date(selectedEntry.createdAt).toLocaleString('zh-CN')}</p>
            <p className="text-sm text-[color:var(--text-secondary)]">
              情绪：{EMOTION_OPTIONS.find((item) => item.key === selectedEntry.emotion)?.label} · 强度：
              {selectedEntry.intensity}
            </p>
            <p className="text-sm text-[color:var(--text-secondary)]">
              类别：{EVENT_CATEGORIES.find((item) => item.key === selectedEntry.category)?.label}
            </p>
            <p className="eu-body">{selectedEntry.note}</p>
            <div className="flex flex-wrap gap-2">
              {selectedEntry.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        ) : null}
      </Modal>
      <Toast items={toasts} />
    </PageShell>
  )
}
