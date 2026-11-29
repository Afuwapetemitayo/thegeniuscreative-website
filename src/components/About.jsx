import useReveal from '../hooks/useReveal.js'

export default function About() {
  const photoRef = useReveal()
  const copyRef = useReveal()

  return (
    <section className="blk about" id="about">
      <div className="wrap agrid">
        <div className="aphoto rv" ref={photoRef}>
          <div className="ring" aria-hidden="true" />
          <img src="/images/temitayo.jpg" alt="Afuwape Temitayo, brand designer and web developer behind Thegeniuscreative" />
        </div>
        <div className="acopy rv" ref={copyRef}>
          <p className="label">The person behind it</p>
          <h2>Hi, I'm Temitayo.</h2>
          <p>
            Most brands don't break in the design or in the code. They break in the handoff:
            the logo goes to one person, the website to another, and nobody owns how the whole
            thing feels. I sit on both sides of that line.
          </p>
          <p>
            Google files me under "creative technologist," which is a fancy way of saying I'm
            the designer <em>and</em> the developer on your project. I build brand identities
            and visual systems, then code the websites and products they live in, for startups,
            food brands, real estate businesses, and event brands across Nigeria. You deal with
            one person, and nothing gets lost in translation.
          </p>
          <p>
            I also build for the problems I keep running into.{' '}
            <strong>Compass OOU</strong> helps students find their way around Olabisi Onabanjo
            University. <strong>Boundrix</strong> helps freelancers hold a boundary without
            losing a client. <strong>Nelway</strong> is bringing CVs, job matching and
            applications into one place. And on LinkedIn, I share what I'm learning about making
            design and dev work together instead of fighting each other.
          </p>
          <div className="atags">
            <span>Brand identity</span>
            <span>Frontend &amp; full-stack dev</span>
            <span>Social media design</span>
            <span>Strategy</span>
            <span>Lagos, Nigeria</span>
          </div>
        </div>
      </div>
    </section>
  )
}
