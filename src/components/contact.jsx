export default function Contact() {
  return (
    <section style={{ padding: '4rem' }}>
      <h2>Contact</h2>
      <p>Have questions? Reach out to us anytime.</p>
      <form style={{ marginTop: '1rem', display: 'grid', gap: '0.75rem', maxWidth: 480 }}>
        <input type="text" placeholder="Your name" style={{ padding: '0.8rem' }} />
        <input type="email" placeholder="Your email" style={{ padding: '0.8rem' }} />
        <textarea placeholder="Message" rows={4} style={{ padding: '0.8rem' }} />
        <button className="cta-button" type="button">Send</button>
      </form>
    </section>
  )
}
