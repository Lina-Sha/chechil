import type { ReactNode } from 'react'
import { Button, Card, Checkbox, Input, Toggle } from './components'

function StateLabel({ children }: { children: string }) {
  return (
    <span className="mb-3 block text-xs font-medium uppercase tracking-wider text-slate-400">
      {children}
    </span>
  )
}

function Section({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-200/50">
      <div className="mb-6 border-b border-slate-100 pb-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {children}
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/40">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            ЗАО "Бещеки"
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Component Library
          </h1>
          <p className="mt-2 max-w-2xl text-base text-slate-500">
            очень интересно.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        <Section title="Button" description="Кнопки с разными состояниями взаимодействия">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <StateLabel>Обычная</StateLabel>
              <Button>Нажми меня</Button>
            </div>
            <div>
              <StateLabel>Hover</StateLabel>
              <Button forceHover>Наведение</Button>
            </div>
            <div>
              <StateLabel>Disabled</StateLabel>
              <Button disabled>Недоступна</Button>
            </div>
            <div>
              <StateLabel>Loading</StateLabel>
              <Button loading>Загрузка…</Button>
            </div>
          </div>
        </Section>

        <Section title="Input" description="Поля ввода с подписью, ошибкой и блокировкой">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <StateLabel>Обычный</StateLabel>
              <Input label="Email" placeholder="name@example.com" />
            </div>
            <div>
              <StateLabel>С текстом</StateLabel>
              <Input label="Email" defaultValue="hello@company.com" />
            </div>
            <div>
              <StateLabel>С ошибкой</StateLabel>
              <Input
                label="Email"
                defaultValue="invalid-email"
                error="Введите корректный email"
              />
            </div>
            <div>
              <StateLabel>Disabled</StateLabel>
              <Input label="Email" placeholder="name@example.com" disabled />
            </div>
          </div>
        </Section>

        <Section title="Card" description="Карточки для контента и медиа">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <StateLabel>Обычная</StateLabel>
              <Card
                title="Быстрый старт"
                description="Создайте проект за минуту с готовыми компонентами и единым стилем."
              />
            </div>
            <div>
              <StateLabel>С картинкой</StateLabel>
              <Card
                title="Горный пейзаж"
                description="Карточка с изображением для визуального контента."
                image="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=340&fit=crop"
                imageAlt="Горы на закате"
              />
            </div>
          </div>
        </Section>

        <Section title="Checkbox" description="Чекбоксы для выбора опций">
          <div className="flex flex-wrap gap-10">
            <div className="pointer-events-none">
              <StateLabel>Не выбран</StateLabel>
              <Checkbox label="Получать уведомления" checked={false} tabIndex={-1} />
            </div>
            <div className="pointer-events-none">
              <StateLabel>Выбран</StateLabel>
              <Checkbox label="Получать уведомления" checked tabIndex={-1} />
            </div>
          </div>
        </Section>

        <Section title="Toggle" description="Переключатели для бинарных настроек">
          <div className="flex flex-wrap gap-10">
            <div className="pointer-events-none">
              <StateLabel>Выкл</StateLabel>
              <Toggle checked={false} label="Тёмная тема" tabIndex={-1} />
            </div>
            <div className="pointer-events-none">
              <StateLabel>Вкл</StateLabel>
              <Toggle checked label="Тёмная тема" tabIndex={-1} />
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-slate-200/80 py-6 text-center text-sm text-slate-400">
        React + Vite + Tailwind CSS + лежать + сосать
      </footer>
    </div>
  )
}

export default App
