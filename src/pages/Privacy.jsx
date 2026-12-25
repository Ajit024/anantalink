const EMAIL = 'contact@anantlink.com'

export default function Privacy() {
  return (
    <main className="section">
      <div className="container text-page">
        <div className="section-label">Updated 25 December 2026</div>
        <h1>Privacy notice</h1>
        <p>This notice covers the anantlink.com website. Anantlink is a business in Ludhiana, Punjab, India.</p>

        <h2>What we collect</h2>
        <p>
          When you send the contact form, we receive your name, organisation and email address. We also receive your
          phone number, hospital size, interest and message if you fill them in.
        </p>
        <p>Please do not send patient information through this website.</p>

        <h2>Why we use it</h2>
        <p>We use these details to reply to you and to talk about what you asked for. We do not sell them.</p>

        <h2>Who handles it</h2>
        <p>
          The form is delivered to our mailbox by EmailJS, an outside email delivery service. If you write to us on
          WhatsApp or by email, those services also handle your message under their own terms.
        </p>

        <h2>How long we keep it</h2>
        <p>We keep your message while we are in contact with you about it. You can ask us to delete it sooner.</p>

        <h2>Your choices</h2>
        <p>
          You can ask for a copy of your details, or ask us to correct or delete them. Write
          to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. You can use the same address for a complaint about how we handled
          your details.
        </p>
      </div>
    </main>
  )
}
