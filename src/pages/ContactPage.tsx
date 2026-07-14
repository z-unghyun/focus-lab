export function ContactPage() {
  return (
    <section className="page readable">
      <div className="page-heading">
        <p className="eyebrow">Contact</p>
        <h1>Contact Focus Lab</h1>
        <p>
          Focus Lab welcomes bug reports, accessibility feedback, and suggestions for clearer game instructions.
        </p>
      </div>
      <section className="info-band">
        <h2>What to include</h2>
        <p>
          Include the page URL, device type, browser, and a short description of what happened. For gameplay feedback,
          mention the game name and difficulty.
        </p>
      </section>
      <section className="info-band">
        <h2>Contact method</h2>
        <p>
          This static site does not process form submissions. Use the repository issue tracker or the contact channel
          listed by the site owner where this project is published.
        </p>
      </section>
      <section className="info-band">
        <h2>Safety note</h2>
        <p>
          Please do not send sensitive personal information, medical history, or account credentials. Focus Lab cannot
          provide medical, therapeutic, or emergency support.
        </p>
      </section>
    </section>
  );
}
