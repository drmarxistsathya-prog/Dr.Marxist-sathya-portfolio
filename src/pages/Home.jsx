
import { Link } from 'react-router-dom'
import heroImg from '../assets/dr.marxistsathya.jpeg'

function Home({ language }) {
  const content = {
    en: {
      eyebrow: 'PUBLIC PROFILE',
      name: 'Dr. Marxist Sathya',
      role: 'All India General Secretary – Youth Wing',
      party: 'United Communist Party of India (UCPI)',
      tagline: 'A Voice for the Voiceless. A Journey for Equality.',
      intro:
        'Committed to social justice, economic equality, workers’ rights and human dignity. His public journey is shaped by a belief that every individual deserves equal opportunity and respect.',
      biographyBtn: 'Explore Biography',
      contactBtn: 'Get in Touch',
      profileLabel: 'Political Leader | Public Representative',
      highlightTitle: 'A commitment to equality',
      highlightText:
        'Working towards a society where dignity, opportunity and justice are not determined by economic or social background.',
      focusTitle: 'Areas of Engagement',
      focusIntro:
        'Public issues and communities that form an important part of his social and political engagement.',
      focus: [
        {
          number: '01',
          title: 'Workers’ Rights',
          text: 'Advocating dignity, fair opportunities and the welfare of working communities.'
        },
        {
          number: '02',
          title: 'Farmers’ Welfare',
          text: 'Highlighting agricultural concerns and the challenges faced by farmers.'
        },
        {
          number: '03',
          title: 'Youth Opportunities',
          text: 'Addressing unemployment and the need for equal opportunities for young people.'
        },
        {
          number: '04',
          title: 'Social Justice',
          text: 'Speaking about equality, human dignity and the protection of vulnerable communities.'
        }
      ],
      aboutLabel: 'ABOUT',
      aboutTitle: 'A journey guided by equality',
      aboutText:
        'Inspired by the teachings of Karl Marx and Friedrich Engels, and guided by his mentor Comrade Baskaran, Dr. Marxist Sathya describes his political journey as a commitment to addressing inequality and working for public welfare.',
      aboutQuote:
        'I did not enter politics in search of power. I entered politics in pursuit of equality.',
      readMore: 'Read Full Biography',
      issuesLabel: 'PUBLIC ISSUES',
      issuesTitle: 'Voices on issues that matter',
      issuesIntro:
        'His public speeches and awareness videos address a range of social and economic concerns.',
      issues: [
        'Unemployment and youth opportunities',
        'Farmers’ concerns and crop insurance',
        'Land rights and development concerns',
        'Rural veterinary healthcare',
        'Pesticide exposure and public health',
        'Child protection and social welfare'
      ],
      mediaLabel: 'MEDIA & UPDATES',
      mediaTitle: 'Follow public addresses and updates',
      mediaText:
        'Explore speeches, awareness videos and public discussions through the official YouTube channel.',
      mediaBtn: 'Explore Media',
      youtubeBtn: 'Visit YouTube Channel',
      closingTitle: 'A vision rooted in equality',
      closingText:
        'A society where wealth does not determine dignity, poverty does not restrict opportunity, and justice belongs equally to everyone.',
      closingBtn: 'Connect'
    },
    ta: {
      eyebrow: 'பொது அறிமுகம்',
      name: 'டாக்டர் மார்க்சிஸ்ட் சத்யா',
      role: 'அகில இந்திய பொதுச் செயலாளர் – இளைஞர் அணி',
      party: 'ஐக்கிய இந்திய கம்யூனிஸ்ட் கட்சி (UCPI)',
      tagline: 'மக்களின் குரலாக. சமத்துவத்தை நோக்கிய பயணம்.',
      intro:
        'சமூக நீதி, பொருளாதார சமத்துவம், தொழிலாளர் உரிமைகள் மற்றும் மனித மாண்பிற்காக அர்ப்பணிப்புடன் செயல்படுபவர். ஒவ்வொருவருக்கும் சமமான வாய்ப்பும் மரியாதையும் கிடைக்க வேண்டும் என்ற நம்பிக்கையே இவரது பொதுவாழ்க்கையின் அடிப்படை.',
      biographyBtn: 'வாழ்க்கை வரலாறு',
      contactBtn: 'தொடர்புகொள்ள',
      profileLabel: 'அரசியல் தலைவர் | பொதுப் பணி',
      highlightTitle: 'சமத்துவத்திற்கான அர்ப்பணிப்பு',
      highlightText:
        'பொருளாதார அல்லது சமூகப் பின்னணியைப் பொருட்படுத்தாமல் அனைவருக்கும் மாண்பு, வாய்ப்பு மற்றும் நீதி கிடைக்கும் சமூகத்தை உருவாக்கும் நோக்கம்.',
      focusTitle: 'செயல்பாட்டுத் தளங்கள்',
      focusIntro:
        'சமூக மற்றும் அரசியல் ஈடுபாட்டில் முக்கியத்துவம் பெறும் மக்கள் மற்றும் பொதுப் பிரச்சினைகள்.',
      focus: [
        {
          number: '01',
          title: 'தொழிலாளர் உரிமைகள்',
          text: 'உழைக்கும் மக்களின் மாண்பு, நியாயமான வாய்ப்புகள் மற்றும் நலன்களை வலியுறுத்துதல்.'
        },
        {
          number: '02',
          title: 'விவசாயிகள் நலன்',
          text: 'விவசாயப் பிரச்சினைகள் மற்றும் விவசாயிகள் எதிர்கொள்ளும் சவால்களை எடுத்துரைத்தல்.'
        },
        {
          number: '03',
          title: 'இளைஞர் வாய்ப்புகள்',
          text: 'வேலையின்மை மற்றும் இளைஞர்களுக்குச் சமமான வாய்ப்புகள் கிடைப்பதன் அவசியம் குறித்து பேசுதல்.'
        },
        {
          number: '04',
          title: 'சமூக நீதி',
          text: 'சமத்துவம், மனித மாண்பு மற்றும் பாதிக்கப்படக்கூடிய மக்களின் பாதுகாப்பு குறித்து குரல் கொடுத்தல்.'
        }
      ],
      aboutLabel: 'அறிமுகம்',
      aboutTitle: 'சமத்துவத்தை வழிகாட்டியாகக் கொண்ட பயணம்',
      aboutText:
        'கார்ல் மார்க்ஸ் மற்றும் பிரெடெரிக் ஏங்கல்ஸின் சிந்தனைகளால் ஈர்க்கப்பட்டு, தனது வழிகாட்டியான தோழர் பாஸ்கரனின் வழிகாட்டுதலுடன், சமத்துவமின்மையை எதிர்கொண்டு மக்கள் நலனுக்காகப் பணியாற்றுவதைத் தனது அரசியல் பயணத்தின் நோக்கமாக டாக்டர் மார்க்சிஸ்ட் சத்யா குறிப்பிடுகிறார்.',
      aboutQuote:
        'அதிகாரத்தைத் தேடி நான் அரசியலுக்கு வரவில்லை. சமத்துவத்தைத் தேடியே அரசியலுக்கு வந்தேன்.',
      readMore: 'முழு வாழ்க்கை வரலாற்றைப் படிக்க',
      issuesLabel: 'பொதுப் பிரச்சினைகள்',
      issuesTitle: 'முக்கியமான மக்கள் பிரச்சினைகள்',
      issuesIntro:
        'அவரது பொதுப் பேச்சுகள் மற்றும் விழிப்புணர்வு காணொளிகளில் பல்வேறு சமூக மற்றும் பொருளாதாரப் பிரச்சினைகள் இடம்பெறுகின்றன.',
      issues: [
        'வேலையின்மை மற்றும் இளைஞர் வாய்ப்புகள்',
        'விவசாயிகள் பிரச்சினைகள் மற்றும் பயிர்க் காப்பீடு',
        'நில உரிமைகள் மற்றும் வளர்ச்சித் திட்டங்கள்',
        'கிராமப்புற கால்நடை மருத்துவ வசதிகள்',
        'பூச்சிக்கொல்லி பாதிப்பு மற்றும் பொது சுகாதாரம்',
        'குழந்தைகள் பாதுகாப்பு மற்றும் சமூக நலன்'
      ],
      mediaLabel: 'ஊடகம் மற்றும் செய்திகள்',
      mediaTitle: 'உரைகள் மற்றும் தகவல்களைப் பின்தொடருங்கள்',
      mediaText:
        'அதிகாரப்பூர்வ YouTube சேனல் மூலம் உரைகள், விழிப்புணர்வு காணொளிகள் மற்றும் பொதுக் கலந்துரையாடல்களைப் பாருங்கள்.',
      mediaBtn: 'ஊடகப் பகுதி',
      youtubeBtn: 'YouTube சேனலைப் பாருங்கள்',
      closingTitle: 'சமத்துவத்தை அடிப்படையாகக் கொண்ட தொலைநோக்கு',
      closingText:
        'செல்வம் ஒருவரின் மாண்பைத் தீர்மானிக்காத, வறுமை வாய்ப்புகளைத் தடுக்காத, அனைவருக்கும் சமமான நீதி கிடைக்கும் சமூகம்.',
      closingBtn: 'தொடர்புகொள்ள'
    }
  }

  const t = content[language] || content.en

  return (
    <main className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="red-dot"></span>
            {t.eyebrow}
          </span>

          <h1>{t.name}</h1>

          <p className="hero-role">{t.role}</p>
          <p className="hero-party">{t.party}</p>

          <h2 className="hero-subtitle">{t.tagline}</h2>
          <p className="hero-description">{t.intro}</p>

          <div className="hero-actions">
            <Link to="/biography" className="primary-button">
              {t.biographyBtn}
            </Link>
            <Link to="/contact" className="secondary-button">
              {t.contactBtn}
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-frame">
            <img
              src={heroImg}
              alt="Dr. Marxist Sathya"
              className="hero-portrait"
            />
          </div>
          <div className="portrait-label">
            <span>{t.profileLabel}</span>
          </div>
          <div className="visual-accent"></div>
        </div>
      </section>

      <section className="home-highlight section-padding">
        <div className="highlight-content">
          <span className="section-kicker">01 / {t.aboutLabel}</span>
          <h2>{t.highlightTitle}</h2>
          <p>{t.highlightText}</p>
        </div>
      </section>

      <section className="home-focus section-padding">
        <div className="section-heading">
          <span className="section-kicker">02 / {t.focusTitle}</span>
          <h2>{t.focusTitle}</h2>
          <p>{t.focusIntro}</p>
        </div>

        <div className="focus-grid">
          {t.focus.map((item) => (
            <article className="focus-card" key={item.number}>
              <span className="focus-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-about section-padding">
        <div className="about-image">
          <img src={heroImg} alt="Dr. Marxist Sathya" />
        </div>

        <div className="about-content">
          <span className="section-kicker">03 / {t.aboutLabel}</span>
          <h2>{t.aboutTitle}</h2>
          <p>{t.aboutText}</p>

          <blockquote>{t.aboutQuote}</blockquote>

          <Link to="/biography" className="text-link">
            {t.readMore} →
          </Link>
        </div>
      </section>

      <section className="home-issues section-padding">
        <div className="section-heading">
          <span className="section-kicker">04 / {t.issuesLabel}</span>
          <h2>{t.issuesTitle}</h2>
          <p>{t.issuesIntro}</p>
        </div>

        <div className="issues-list">
          {t.issues.map((issue, index) => (
            <div className="issue-row" key={issue}>
              <span className="issue-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{issue}</h3>
              <span className="issue-mark">↗</span>
            </div>
          ))}
        </div>

        <p className="issues-disclaimer">
          {language === 'ta'
            ? 'இவை பொதுப் பேச்சுகள் மற்றும் விழிப்புணர்வு காணொளிகளில் இடம்பெற்ற தலைப்புகள்.'
            : 'These are topics featured in public speeches and awareness videos.'}
        </p>
      </section>

      <section className="home-media section-padding">
        <div className="media-content">
          <span className="section-kicker">05 / {t.mediaLabel}</span>
          <h2>{t.mediaTitle}</h2>
          <p>{t.mediaText}</p>

          <div className="hero-actions">
            <Link to="/media" className="primary-button">
              {t.mediaBtn}
            </Link>
            <a
              href="https://youtube.com/@dr.marxistsathya"
              target="_blank"
              rel="noreferrer"
              className="secondary-button"
            >
              {t.youtubeBtn}
            </a>
          </div>
        </div>
      </section>

      <section className="home-closing section-padding">
        <span className="section-kicker">06 / UCPI</span>
        <h2>{t.closingTitle}</h2>
        <p>{t.closingText}</p>
        <Link to="/contact" className="primary-button">
          {t.closingBtn}
        </Link>
      </section>
    </main>
  )
}

export default Home
