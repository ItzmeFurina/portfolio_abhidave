import { Mail, Send } from 'lucide-react'

export default function ContactForm({ email, recipientName }) {
  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const senderEmail = formData.get('email')
    const message = formData.get('message')
    const subject = `Portfolio inquiry from ${name}`
    const body = `Hi ${recipientName},\n\n${message}\n\nFrom: ${name}\nEmail: ${senderEmail}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <div className="contact-aside">
      <div className="contact-form-heading">
        <div className="contact-aside-mark"><Mail size={20} /></div>
        <div><span className="card-kicker">SEND A MESSAGE</span><p>Opportunities, ideas, or just a hello.</p></div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        <label>Message<textarea name="message" rows="3" placeholder="What would you like to talk about?" required /></label>
        <button className="button button-primary" type="submit">Open email draft <Send size={14} /></button>
      </form>
    </div>
  )
}
