
const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/1489838137540375'
  },
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/drmarxistsathya/'
  },
  {
    name: 'X (Twitter)',
    url: 'https://x.com/DrMarxistSathya'
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com/@dr.marxistsathya'
  }
]

function Contact({ language }) {
  const content = {
    en: {
      kicker: 'GET IN TOUCH',
      title: 'Contact',
      description:
        'For enquiries, communication and public engagement, please use the contact details below.',
      emailLabel: 'EMAIL',
      socialTitle: 'Connect on Social Media',
      note: 'Follow the official social media channels for updates and public communications.'
    },
    ta: {
      kicker: 'தொடர்புகொள்ள',
      title: 'தொடர்பு',
      description:
        'விசாரணைகள் மற்றும் தொடர்புகளுக்கு கீழே உள்ள விவரங்களைப் பயன்படுத்தவும்.',
      emailLabel: 'மின்னஞ்சல்',
      socialTitle: 'சமூக வலைதளங்களில் இணையுங்கள்',
      note: 'புதுப்பிப்புகள் மற்றும் தகவல்களுக்கு அதிகாரப்பூர்வ சமூக வலைதளப் பக்கங்களைப் பின்தொடரவும்.'
    }
  }

  const t = content[language] || content.en

  return (
    <main className="contact-section section-padding">
      <div className="contact-copy">
        <span className="section-kicker">{t.kicker}</span>

        <h1>{t.title}</h1>

        <p>{t.description}</p>

        <div className="email-block">
          <span>{t.emailLabel}</span>

          <a href="mailto:drmarxisathya@gmail.com">
            drmarxisathya@gmail.com
          </a>
        </div>

        <h2>{t.socialTitle}</h2>

        <div className="social-links">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.name}
            </a>
          ))}
        </div>

        <p>{t.note}</p>
      </div>
    </main>
  )
}

export default Contact
