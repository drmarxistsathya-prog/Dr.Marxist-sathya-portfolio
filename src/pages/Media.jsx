
function Media({ language }) {
  const content = {
    en: {
      kicker: 'MEDIA & COMMUNICATION',
      title: 'Media',
      subtitle: 'Speeches, public discussions and awareness videos.',
      introTitle: 'Public communication',
      intro:
        'Explore public addresses and awareness content covering social, economic and community-related issues.',
      youtubeTitle: 'Official YouTube Channel',
      youtubeDescription:
        'Visit the official channel to explore available speeches, public discussions and awareness videos.',
      youtubeButton: 'Visit YouTube Channel',
      topicsTitle: 'Topics covered',
      topics: [
        'Farmers’ welfare and crop insurance',
        'Youth unemployment and opportunities',
        'Land rights and development concerns',
        'Rural veterinary healthcare',
        'Pesticide exposure and public health',
        'Child protection and social welfare'
      ],
      note:
        'The topics listed here are a general overview of subjects covered in public videos. Individual video links and publication dates can be added after verification.',
      closingTitle: 'Stay informed',
      closingText:
        'Follow the official channel for future public addresses and awareness content.'
    },
    ta: {
      kicker: 'ஊடகம் மற்றும் தொடர்பு',
      title: 'ஊடகம்',
      subtitle: 'உரைகள், பொதுக் கலந்துரையாடல்கள் மற்றும் விழிப்புணர்வு காணொளிகள்.',
      introTitle: 'பொதுத் தொடர்பு',
      intro:
        'சமூக, பொருளாதார மற்றும் மக்கள் நலன் தொடர்பான பிரச்சினைகளை எடுத்துரைக்கும் உரைகள் மற்றும் விழிப்புணர்வு உள்ளடக்கங்களைப் பாருங்கள்.',
      youtubeTitle: 'அதிகாரப்பூர்வ YouTube சேனல்',
      youtubeDescription:
        'உரைகள், பொதுக் கலந்துரையாடல்கள் மற்றும் விழிப்புணர்வு காணொளிகளைப் பார்ப்பதற்கு அதிகாரப்பூர்வ சேனலைப் பார்வையிடுங்கள்.',
      youtubeButton: 'YouTube சேனலைப் பாருங்கள்',
      topicsTitle: 'விவாதிக்கப்பட்ட தலைப்புகள்',
      topics: [
        'விவசாயிகள் நலன் மற்றும் பயிர்க் காப்பீடு',
        'இளைஞர் வேலையின்மை மற்றும் வாய்ப்புகள்',
        'நில உரிமைகள் மற்றும் வளர்ச்சிப் பிரச்சினைகள்',
        'கிராமப்புற கால்நடை மருத்துவம்',
        'பூச்சிக்கொல்லி பாதிப்பு மற்றும் பொது சுகாதாரம்',
        'குழந்தைகள் பாதுகாப்பு மற்றும் சமூக நலன்'
      ],
      note:
        'இங்கு குறிப்பிடப்பட்டுள்ளவை பொதுக் காணொளிகளில் இடம்பெற்ற தலைப்புகளின் சுருக்கமாகும். தனிப்பட்ட காணொளி இணைப்புகள் மற்றும் வெளியீட்டுத் தேதிகளைச் சரிபார்த்த பிறகு சேர்க்கலாம்.',
      closingTitle: 'தகவலுடன் இருங்கள்',
      closingText:
        'எதிர்கால உரைகள் மற்றும் விழிப்புணர்வு உள்ளடக்கங்களுக்கு அதிகாரப்பூர்வ சேனலைப் பின்தொடருங்கள்.'
    }
  }

  const t = content[language] || content.en

  return (
    <main className="content-page media-page">
      <section className="page-banner">
        <div className="page-banner-content">
          <span className="section-kicker">{t.kicker}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </section>

      <section className="media-intro section-padding">
        <span className="section-kicker">01 / {t.introTitle}</span>
        <h2>{t.introTitle}</h2>
        <p>{t.intro}</p>
      </section>

      <section className="youtube-feature section-padding">
        <div className="youtube-feature-content">
          <span className="youtube-label">YOUTUBE</span>
          <h2>{t.youtubeTitle}</h2>
          <p>{t.youtubeDescription}</p>

          <a
            href="https://youtube.com/@dr.marxistsathya"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            {t.youtubeButton}
          </a>
        </div>
      </section>

      <section className="media-topics section-padding">
        <div className="section-heading">
          <span className="section-kicker">02 / {t.topicsTitle}</span>
          <h2>{t.topicsTitle}</h2>
        </div>

        <div className="media-topic-list">
          {t.topics.map((topic, index) => (
            <div className="media-topic" key={topic}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{topic}</h3>
              <span className="topic-arrow">↗</span>
            </div>
          ))}
        </div>

        <p className="media-note">{t.note}</p>
      </section>

      <section className="media-closing section-padding">
        <h2>{t.closingTitle}</h2>
        <p>{t.closingText}</p>
        <a
          href="https://youtube.com/@dr.marxistsathya"
          target="_blank"
          rel="noreferrer"
          className="secondary-button"
        >
          {t.youtubeButton}
        </a>
      </section>
    </main>
  )
}

export default Media
