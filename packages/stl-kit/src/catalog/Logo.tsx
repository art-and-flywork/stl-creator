import logo from './images/logo.svg'

/** The STL Creator wordmark. `alt` says what it stands for on that page: the heading, or a link home. */
export function Logo({ alt }: { alt: string }) {
  return <img className="logo" src={logo} alt={alt} width={824} height={341} />
}
