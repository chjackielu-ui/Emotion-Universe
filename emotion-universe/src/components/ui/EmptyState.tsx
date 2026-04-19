interface EmptyStateProps {
  title: string
  description: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="eu-glass rounded-[18px] p-6 text-center">
      <div className="mx-auto mb-3 h-10 w-10 rounded-full bg-indigo-400/20 shadow-[0_0_25px_rgba(129,140,248,0.4)]" />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 eu-body">{description}</p>
    </div>
  )
}
