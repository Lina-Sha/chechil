import type { ReactNode } from 'react'

export interface CardProps {
  title: string
  description?: string
  image?: string
  imageAlt?: string
  children?: ReactNode
}

export function Card({ title, description, image, imageAlt, children }: CardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50 transition-shadow duration-200 hover:shadow-md hover:shadow-slate-200/60">
      {image && (
        <div className="aspect-[16/9] overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={imageAlt ?? title}
            className="h-full w-full object-cover"
          />
        </div>
      )}
      <div className="p-5">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {description && (
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{description}</p>
        )}
        {children}
      </div>
    </article>
  )
}
