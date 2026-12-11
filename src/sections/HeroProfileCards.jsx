export default function HeroProfileCards({ name }) {
  return (
    <div className="hero-profile-cards">
      <div className="hero-illustration reveal">
        <article className="hero-code-card">
          <div className="hero-code-header">
            <div className="window-dots" aria-hidden="true"><span /><span /><span /></div>
            <span>about-me.ts</span>
            <span className="terminal-more" aria-hidden="true">•••</span>
          </div>
          <pre className="hero-code-block" aria-label="TypeScript profile snippet">
            <code>
              <span className="hero-code-line">
                <span className="hero-line-number">01</span>
                <span className="code-keyword">const</span>{' '}
                <span className="code-variable">developer</span> = {'{'}
              </span>
              <span className="hero-code-line">
                <span className="hero-line-number">02</span>  name: <span className="code-string">&apos;{name}&apos;</span>,
              </span>
              <span className="hero-code-line">
                <span className="hero-line-number">03</span>  studying: <span className="code-string">&apos;BSIT&apos;</span>,
              </span>
              <span className="hero-code-line">
                <span className="hero-line-number">04</span>  building: [
              </span>
              <span className="hero-code-line">
                <span className="hero-line-number">05</span>    <span className="code-string">&apos;web&apos;</span>, <span className="code-string">&apos;mobile&apos;</span>,
              </span>
              <span className="hero-code-line">
                <span className="hero-line-number">06</span>    <span className="code-string">&apos;better ideas&apos;</span>
              </span>
              <span className="hero-code-line">
                <span className="hero-line-number">07</span>  ],
              </span>
              <span className="hero-code-line">
                <span className="hero-line-number">08</span>  openTo: <span className="code-orange">internship</span>
              </span>
              <span className="hero-code-line">
                <span className="hero-line-number">09</span>
                {'}'}
                <span className="cursor" aria-label="blinking cursor">▍</span>
              </span>
            </code>
          </pre>
          <div className="hero-code-footer">
            <span><span className="status-dot" /> available for opportunities</span>
            <span>UTF-8</span>
          </div>
        </article>
      </div>
      <article className="hero-work-card reveal">
        <span className="card-kicker">HOW I WORK</span>
        <p>
          I approach projects by turning ideas into functional applications. From developing our
          thesis mobile app to building web-based systems and Unity game prototypes, I focus on
          learning, solving problems, testing, and continuously improving my work.
        </p>
      </article>
    </div>
  )
}
