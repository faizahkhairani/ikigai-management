import type { ReactNode } from "react"

const PageHeading = ({title, children}:{ title: string; children: ReactNode }) => {
  return (
    <header className="ik-heading">
      <div className="ik-heading-panel">
      <h1 className="font-ik-title text-[28px] leading-[1.1] text-balance text-ik-title md:text-[48px]">
        {title}
      </h1>
      <p className="mx-auto mt-2 max-w-[62ch] text-pretty text-ik-ink">{children}</p>
      </div>
    </header>
  )
}

export default PageHeading
