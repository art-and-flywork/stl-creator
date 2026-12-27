import { SupportLink } from './support'

/**
 * "Made with ❤️ by Art & Flywork" and a Ko-fi tip control, at the bottom of
 * the index and of every creator's panel. `support={false}` leaves out the tip
 * control, for a page that offers it elsewhere.
 */
export function MadeBy({ creator, support = true }: { creator?: string; support?: boolean }) {
  return (
    <footer className="made-by">
      Made with <span role="img" aria-label="love">❤️</span> by{' '}
      <a href="https://artandflywork.com" target="_blank" rel="noreferrer">
        Art &amp; Flywork
      </a>
      {support && (
        <SupportLink from="footer" creator={creator} className="support">
          ☕ Buy me a coffee
        </SupportLink>
      )}
    </footer>
  )
}
