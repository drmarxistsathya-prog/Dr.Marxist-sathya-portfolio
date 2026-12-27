
import heroImg from '../assets/dr.marxistsathya.jpeg'

function Gallery({ language }) {
  const content = {
    en: {
      kicker: 'PHOTO COLLECTION',
      title: 'Gallery',
      subtitle: 'A visual introduction to Dr. Marxist Sathya.',
      introTitle: 'Profile photograph',
      intro:
        'A collection of photographs documenting the public profile and activities of Dr. Marxist Sathya.',
      caption: 'Dr. Marxist Sathya',
      note:
        'Additional photographs from verified public events, meetings and activities can be added here as they become available.',
      closing: 'Every photograph tells a part of the journey.'
    },
    ta: {
      kicker: 'புகைப்படத் தொகுப்பு',
      title: 'புகைப்படங்கள்',
      subtitle: 'டாக்டர் மார்க்சிஸ்ட் சத்யாவின் புகைப்பட அறிமுகம்.',
      introTitle: 'சுயவிவரப் புகைப்படம்',
      intro:
        'டாக்டர் மார்க்சிஸ்ட் சத்யாவின் பொதுவாழ்க்கை மற்றும் செயல்பாடுகளைப் பதிவு செய்யும் புகைப்படத் தொகுப்பு.',
      caption: 'டாக்டர் மார்க்சிஸ்ட் சத்யா',
      note:
        'உறுதிப்படுத்தப்பட்ட பொதுநிகழ்வுகள், சந்திப்புகள் மற்றும் செயல்பாடுகளின் கூடுதல் புகைப்படங்கள் கிடைக்கும்போது இங்கு சேர்க்கலாம்.',
      closing: 'ஒவ்வொரு புகைப்படமும் பயணத்தின் ஒரு பகுதியைச் சொல்கிறது.'
    }
  }

  const t = content[language] || content.en

  return (
    <main className="content-page gallery-page">
      <section className="page-banner">
        <div className="page-banner-content">
          <span className="section-kicker">{t.kicker}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </section>

      <section className="gallery-intro section-padding">
        <span className="section-kicker">01 / {t.introTitle}</span>
        <h2>{t.introTitle}</h2>
        <p>{t.intro}</p>
      </section>

      <section className="gallery-content section-padding">
        <figure className="gallery-feature">
          <img src={heroImg} alt="Dr. Marxist Sathya" />
          <figcaption>{t.caption}</figcaption>
        </figure>

        <p className="gallery-note">{t.note}</p>
      </section>

      <section className="gallery-closing section-padding">
        <h2>{t.closing}</h2>
      </section>
    </main>
  )
}

export default Gallery
