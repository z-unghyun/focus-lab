export function AboutPage() {
  return (
    <section className="page readable">
      <div className="page-heading">
        <p className="eyebrow">About</p>
        <h1>Focus Lab</h1>
        <p>
          Focus Lab is a browser-based collection of casual mini games inspired by concentration, memory, and response
          activities. It is built for short, low-pressure play sessions.
        </p>
      </div>
      <div className="info-band">
        <h2>Important Notice</h2>
        <p>
          Focus Lab does not provide diagnosis, treatment, training claims, or health assessment. It does not test for
          ADHD or any medical condition. Scores and timing are game feedback only.
        </p>
      </div>
      <div className="info-band">
        <h2>Accessibility</h2>
        <p>
          Core controls are keyboard accessible, status changes are announced where useful, animation respects reduced
          motion settings, and the games do not rely on color alone to communicate state.
        </p>
      </div>
      <div className="info-band">
        <h2>Editorial approach</h2>
        <p>
          Focus Lab keeps each page focused on one purpose: playing a game, reading a guide, or reviewing site
          information. The site avoids duplicate filler pages and does not hide unfinished features behind inactive
          buttons.
        </p>
      </div>
    </section>
  );
}
