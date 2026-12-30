import React from 'react'

const LOGO_SRC = '';

const Logo = () => {
    if (LOGO_SRC) {
    return <img className="h-12 w-14 object-contain" src={LOGO_SRC} alt="Ikigai" />;
  }
  return (
    <span className="grid h-12 w-14 place-items-center" role="img" aria-label="Ikigai">
      <svg className="col-start-1 row-start-1 h-11! w-12! fill-blue-300" viewBox="0 0 48 44" aria-hidden="true">
        <path d="M24 43C10 33 1 24 1 13.5C1 6.5 6.3 1 13 1C17.6 1 21.6 3.4 24 7.2C26.4 3.4 30.4 1 35 1C41.7 1 47 6.5 47 13.5C47 24 38 33 24 43Z" />
      </svg>
      <span className="col-start-1 row-start-1 font-logo text-[19px] leading-none text-pink-700 [-webkit-text-stroke:4px_#fff] [paint-order:stroke]" aria-hidden="true">
        Ikigai
      </span>
    </span>
  )
}

export default Logo
