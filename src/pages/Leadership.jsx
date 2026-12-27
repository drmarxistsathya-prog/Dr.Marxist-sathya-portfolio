
function Leadership({ language }) {
  const content = {
    en: {
      kicker: 'ORGANISATIONAL ROLE',
      title: 'Leadership',
      subtitle: 'Responsibility, public engagement and commitment to equality.',
      roleLabel: 'CURRENT DESIGNATION',
      role: 'All India General Secretary – Youth Wing',
      organisation: 'United Communist Party of India (UCPI)',
      introTitle: 'Leadership and public responsibility',
      intro:
        'Dr. Marxist Sathya serves as the All India General Secretary – Youth Wing of the United Communist Party of India. His stated public commitments include social justice, workers’ rights, economic equality and the welfare of disadvantaged communities.',
      areasTitle: 'Areas of commitment',
      areasIntro:
        'The following themes reflect the values and public issues associated with his stated work.',
      areas: [
        ['01', 'Youth Participation', 'Encouraging young people to engage with social issues and democratic public life.'],
        ['02', 'Workers’ Welfare', 'Highlighting the dignity, rights and concerns of working communities.'],
        ['03', 'Farmers’ Concerns', 'Drawing attention to agricultural challenges and farmers’ welfare.'],
        ['04', 'Social Equality', 'Advocating equal dignity, rights and opportunities across society.'],
        ['05', 'Community Welfare', 'Addressing concerns affecting women, children and disadvantaged communities.'],
        ['06', 'Public Awareness', 'Using speeches and awareness content to discuss social and economic issues.']
      ],
      note:
        'This page describes the designation and areas of commitment supplied for this profile. It does not imply additional offices, awards or achievements.',
      closingTitle: 'Leadership through public responsibility',
      closingText:
        'A commitment to listen to public concerns, discuss social challenges and work towards equality.'
    },
    ta: {
      kicker: 'அமைப்பு சார்ந்த பொறுப்பு',
      title: 'தலைமைத்துவம்',
      subtitle: 'பொறுப்பு, மக்கள் தொடர்பு மற்றும் சமத்துவத்திற்கான அர்ப்பணிப்பு.',
      roleLabel: 'தற்போதைய பதவி',
      role: 'அகில இந்திய பொதுச் செயலாளர் – இளைஞர் அணி',
      organisation: 'ஐக்கிய இந்திய கம்யூனிஸ்ட் கட்சி (UCPI)',
      introTitle: 'தலைமைத்துவமும் பொதுப் பொறுப்பும்',
      intro:
        'டாக்டர் மார்க்சிஸ்ட் சத்யா, ஐக்கிய இந்திய கம்யூனிஸ்ட் கட்சியின் இளைஞர் அணியின் அகில இந்திய பொதுச் செயலாளராகப் பணியாற்றுகிறார். சமூக நீதி, தொழிலாளர் உரிமைகள், பொருளாதார சமத்துவம் மற்றும் பின்தங்கிய மக்களின் நலன் ஆகியவை அவரது பொதுவாழ்க்கை உறுதிப்பாடுகளில் அடங்கும்.',
      areasTitle: 'அர்ப்பணிப்பின் தளங்கள்',
      areasIntro:
        'அவரது பொதுப் பணியுடன் தொடர்புடைய மதிப்புகள் மற்றும் பிரச்சினைகளைப் பின்வரும் தலைப்புகள் பிரதிபலிக்கின்றன.',
      areas: [
        ['01', 'இளைஞர் பங்கேற்பு', 'சமூகப் பிரச்சினைகள் மற்றும் ஜனநாயக பொதுவாழ்வில் இளைஞர்கள் பங்கேற்பதை ஊக்குவித்தல்.'],
        ['02', 'தொழிலாளர் நலன்', 'உழைக்கும் மக்களின் மாண்பு, உரிமைகள் மற்றும் பிரச்சினைகளை எடுத்துரைத்தல்.'],
        ['03', 'விவசாயிகள் பிரச்சினைகள்', 'விவசாயச் சவால்கள் மற்றும் விவசாயிகள் நலன் குறித்து கவனம் செலுத்துதல்.'],
        ['04', 'சமூக சமத்துவம்', 'சமூகத்தின் அனைத்து தரப்பினருக்கும் சமமான மாண்பு, உரிமைகள் மற்றும் வாய்ப்புகளை வலியுறுத்துதல்.'],
        ['05', 'சமூக நலன்', 'பெண்கள், குழந்தைகள் மற்றும் பின்தங்கிய சமூகத்தினரைப் பாதிக்கும் பிரச்சினைகளை எடுத்துரைத்தல்.'],
        ['06', 'விழிப்புணர்வு', 'உரைகள் மற்றும் விழிப்புணர்வு உள்ளடக்கங்கள் மூலம் சமூக மற்றும் பொருளாதாரப் பிரச்சினைகளை விவாதித்தல்.']
      ],
      note:
        'இந்தப் பக்கம் இவ்விவரத்திற்காக வழங்கப்பட்ட பதவி மற்றும் அர்ப்பணிப்புத் தளங்களை விவரிக்கிறது. கூடுதல் பதவிகள், விருதுகள் அல்லது சாதனைகளைக் குறிப்பிடவில்லை.',
      closingTitle: 'பொறுப்பின் வழியே தலைமைத்துவம்',
      closingText:
        'மக்களின் பிரச்சினைகளைக் கேட்டறிந்து, சமூகச் சவால்களை விவாதித்து, சமத்துவத்தை நோக்கிச் செயல்படுவதற்கான அர்ப்பணிப்பு.'
    }
  }

  const t = content[language] || content.en

  return (
    <main className="content-page leadership-page">
      <section className="page-banner">
        <div className="page-banner-content">
          <span className="section-kicker">{t.kicker}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </section>

      <section className="leadership-intro section-padding">
        <div className="leadership-role-card">
          <span className="section-kicker">{t.roleLabel}</span>
          <h2>{t.role}</h2>
          <p>{t.organisation}</p>
        </div>

        <div className="leadership-intro-text">
          <span className="section-kicker">01 / {t.introTitle}</span>
          <h2>{t.introTitle}</h2>
          <p>{t.intro}</p>
        </div>
      </section>

      <section className="leadership-areas section-padding">
        <div className="section-heading">
          <span className="section-kicker">02 / {t.areasTitle}</span>
          <h2>{t.areasTitle}</h2>
          <p>{t.areasIntro}</p>
        </div>

        <div className="leadership-grid">
          {t.areas.map(([number, title, description]) => (
            <article className="leadership-card" key={number}>
              <span className="focus-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <p className="leadership-note">{t.note}</p>
      </section>

      <section className="leadership-closing section-padding">
        <span className="section-kicker">03 / UCPI</span>
        <h2>{t.closingTitle}</h2>
        <p>{t.closingText}</p>
      </section>
    </main>
  )
}

export default Leadership
