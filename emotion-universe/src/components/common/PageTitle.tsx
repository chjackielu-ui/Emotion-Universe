interface PageTitleProps {
  title: string
  description: string
}

export function PageTitle({ title, description }: PageTitleProps) {
  return (
    <header className="space-y-2">
      <h1 className="eu-page-title">{title}</h1>
      <p className="eu-sub-title max-w-3xl">{description}</p>
    </header>
  )
}
