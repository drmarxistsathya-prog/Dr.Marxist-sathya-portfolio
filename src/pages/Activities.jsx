
function Activities({ language }) {
  const content = {
    en: {
      kicker: 'PUBLIC ENGAGEMENT',
      title: 'Activities & Public Issues',
      subtitle: 'An overview of social and economic issues addressed through public discussions and awareness content.',
      introTitle: 'Issues that deserve attention',
      intro:
        'Public engagement includes bringing attention to concerns affecting different sections of society. The topics below are drawn from the speeches and awareness videos associated with this profile.',
      categories: [
        {
          number: '01',
          title: 'Farmers & Agriculture',
          description: 'Agricultural welfare, crop insurance and concerns affecting farming communities.',
          topics: ['Crop insurance', 'Farmers’ welfare', 'Agricultural concerns']
        },
        {
          number: '02',
          title: 'Youth & Employment',
          description: 'The challenges faced by young people and the importance of fair opportunities.',
          topics: ['Unemployment', 'Youth opportunities', 'Workers’ unity']
        },
        {
          number: '03',
          title: 'Workers & Economic Rights',
          description: 'Discussions on workers’ dignity, economic equality and the welfare of working communities.',
          topics: ['Workers’ rights', 'Economic equality', 'Socialism']
        },
        {
          number: '04',
          title: 'Women & Child Protection',
          description: 'Issues concerning safety, dignity and the rights of women and children.',
          topics: ['Child marriage', 'Dowry-related concerns', 'Child protection']
        },
        {
          number: '05',
          title: 'Public Health & Rural Services',
          description: 'Awareness about public health risks and access to essential rural services.',
          topics: ['Pesticide exposure', 'Rural veterinary healthcare', 'Public health']
        },
        {
          number: '06',
          title: 'Land & Community Rights',
          description: 'Public concerns involving land rights, development and community welfare.',
          topics: ['Land rights', 'Development concerns', 'Community welfare']
        }
      ],
      disclaimer:
        'The categories describe subjects discussed in public speeches and awareness videos. They should not be interpreted as a verified record of protests, campaigns or completed initiatives.',
      closingTitle: 'Public awareness begins with informed discussion',
      closingText:
        'Explore the Media page for speeches and awareness videos covering these issues.',
      button: 'Explore Media'
    },
    ta: {
      kicker: 'பொதுமக்கள் தொடர்பு',
      title: 'செயல்பாடுகள் மற்றும் பொதுப் பிரச்சினைகள்',
      subtitle: 'பொதுக் கலந்துரையாடல்கள் மற்றும் விழிப்புணர்வு உள்ளடக்கங்கள் மூலம் எடுத்துரைக்கப்படும் சமூக மற்றும் பொருளாதாரப் பிரச்சினைகள்.',
      introTitle: 'கவனம் செலுத்த வேண்டிய பிரச்சினைகள்',
      intro:
        'சமூகத்தின் பல்வேறு தரப்பினரைப் பாதிக்கும் பிரச்சினைகளைப் பொதுவெளியில் எடுத்துரைப்பதும் பொதுமக்கள் தொடர்பின் ஒரு பகுதியாகும். கீழே உள்ள தலைப்புகள் இந்தப் பக்கத்துடன் தொடர்புடைய உரைகள் மற்றும் விழிப்புணர்வு காணொளிகளில் இடம்பெற்றவை.',
      categories: [
        {
          number: '01',
          title: 'விவசாயிகள் மற்றும் விவசாயம்',
          description: 'விவசாய நலன், பயிர்க் காப்பீடு மற்றும் விவசாய சமூகத்தினர் எதிர்கொள்ளும் பிரச்சினைகள்.',
          topics: ['பயிர்க் காப்பீடு', 'விவசாயிகள் நலன்', 'விவசாயப் பிரச்சினைகள்']
        },
        {
          number: '02',
          title: 'இளைஞர்கள் மற்றும் வேலைவாய்ப்பு',
          description: 'இளைஞர்கள் எதிர்கொள்ளும் சவால்கள் மற்றும் நியாயமான வாய்ப்புகளின் அவசியம்.',
          topics: ['வேலையின்மை', 'இளைஞர் வாய்ப்புகள்', 'தொழிலாளர் ஒற்றுமை']
        },
        {
          number: '03',
          title: 'தொழிலாளர்கள் மற்றும் பொருளாதார உரிமைகள்',
          description: 'தொழிலாளர் மாண்பு, பொருளாதார சமத்துவம் மற்றும் உழைக்கும் மக்களின் நலன் குறித்த விவாதங்கள்.',
          topics: ['தொழிலாளர் உரிமைகள்', 'பொருளாதார சமத்துவம்', 'சோசலிசம்']
        },
        {
          number: '04',
          title: 'பெண்கள் மற்றும் குழந்தைகள் பாதுகாப்பு',
          description: 'பெண்கள் மற்றும் குழந்தைகளின் பாதுகாப்பு, மாண்பு மற்றும் உரிமைகள் தொடர்பான பிரச்சினைகள்.',
          topics: ['குழந்தைத் திருமணம்', 'வரதட்சணை தொடர்பான பிரச்சினைகள்', 'குழந்தைகள் பாதுகாப்பு']
        },
        {
          number: '05',
          title: 'பொது சுகாதாரம் மற்றும் கிராமப்புற சேவைகள்',
          description: 'பொது சுகாதார அபாயங்கள் மற்றும் அத்தியாவசிய கிராமப்புற சேவைகள் குறித்த விழிப்புணர்வு.',
          topics: ['பூச்சிக்கொல்லி பாதிப்பு', 'கிராமப்புற கால்நடை மருத்துவம்', 'பொது சுகாதாரம்']
        },
        {
          number: '06',
          title: 'நிலம் மற்றும் சமூக உரிமைகள்',
          description: 'நில உரிமைகள், வளர்ச்சி மற்றும் சமூக நலன் தொடர்பான பொதுப் பிரச்சினைகள்.',
          topics: ['நில உரிமைகள்', 'வளர்ச்சித் திட்டங்கள்', 'சமூக நலன்']
        }
      ],
      disclaimer:
        'இந்தப் பிரிவுகள் பொதுப் பேச்சுகள் மற்றும் விழிப்புணர்வு காணொளிகளில் விவாதிக்கப்பட்ட தலைப்புகளை விவரிக்கின்றன. இவை உறுதிப்படுத்தப்பட்ட போராட்டங்கள், பிரச்சாரங்கள் அல்லது நிறைவேற்றப்பட்ட திட்டங்களின் பதிவாகக் கருதப்படக்கூடாது.',
      closingTitle: 'தகவலறிந்த விவாதமே பொதுவிழிப்புணர்வின் தொடக்கம்',
      closingText:
        'இந்தப் பிரச்சினைகள் தொடர்பான உரைகள் மற்றும் விழிப்புணர்வு காணொளிகளுக்கு ஊடகப் பக்கத்தைப் பார்வையிடுங்கள்.',
      button: 'ஊடகப் பகுதியைப் பாருங்கள்'
    }
  }

  const t = content[language] || content.en

  return (
    <main className="content-page activities-page">
      <section className="page-banner">
        <div className="page-banner-content">
          <span className="section-kicker">{t.kicker}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </section>

      <section className="activities-intro section-padding">
        <span className="section-kicker">01 / {t.introTitle}</span>
        <h2>{t.introTitle}</h2>
        <p>{t.intro}</p>
      </section>

      <section className="activities-content section-padding">
        <div className="activities-grid">
          {t.categories.map((category) => (
            <article className="activity-card" key={category.number}>
              <span className="focus-number">{category.number}</span>
              <h2>{category.title}</h2>
              <p>{category.description}</p>

              <ul>
                {category.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="activities-disclaimer">{t.disclaimer}</p>
      </section>

      <section className="activities-closing section-padding">
        <h2>{t.closingTitle}</h2>
        <p>{t.closingText}</p>
        <a href="/media" className="primary-button">
          {t.button}
        </a>
      </section>
    </main>
  )
}

export default Activities
