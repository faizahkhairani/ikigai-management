import type { ReactNode } from "react"

function Sparkle({ className = 'size-3.5' }: { className?: string }) {
  return (
    <svg className={`shrink-0 fill-pastel-pink-text ${className}`} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 0C8.7 4.9 11.1 7.3 16 8C11.1 8.7 8.7 11.1 8 16C7.3 11.1 4.9 8.7 0 8C4.9 7.3 7.3 4.9 8 0Z" />
    </svg>
  );
}


const PageHeading = ({title, children}:{ title: string; children: ReactNode }) => {
  return (
    <header>
      <h1 className="font-display text-[28px] leading-tight font-bold text-balance text-pastel-blue-text md:text-[40px]">
        {title}
        <Sparkle className="ml-1.5 inline size-4 align-super" />
      </h1>
      <p className="mt-2 text-slate-600">{children}</p>
    </header>
  )
}

export default PageHeading
