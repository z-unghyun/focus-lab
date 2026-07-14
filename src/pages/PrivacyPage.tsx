export function PrivacyPage() {
  return (
    <section className="page readable">
      <div className="page-heading">
        <p className="eyebrow">Policy</p>
        <h1>Privacy Policy</h1>
        <p>Last updated: July 14, 2026. Focus Lab is designed to be playable without an account.</p>
      </div>
      <section className="info-band">
        <h2>Information we store</h2>
        <p>
          Focus Lab stores only local gameplay preferences in your browser, such as selected difficulty, sound setting,
          and best game score. This data is saved with localStorage on your device and is not sent to a server by this
          application.
        </p>
      </section>
      <section className="info-band">
        <h2>Analytics and advertising</h2>
        <p>
          The current application code does not include analytics scripts or advertising tags. If advertising is added
          later, this policy should be updated before publication to explain the provider and any relevant choices.
        </p>
      </section>
      <section className="info-band">
        <h2>Contact</h2>
        <p>
          For privacy questions, use the contact page. Do not send medical information, sensitive personal information,
          or passwords through the contact channel.
        </p>
      </section>
    </section>
  );
}
