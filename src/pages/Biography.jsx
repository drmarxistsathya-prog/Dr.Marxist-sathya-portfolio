
function Biography({ language }) {
  const content = {
    en: {
      kicker: 'THE JOURNEY',
      title: 'Biography',
      subtitle: 'A life shaped by the pursuit of equality and social justice.',
      introTitle: 'About Dr. Marxist Sathya',
      paragraphs: [
        'Dr. Marxist Sathya is an Indian communist political leader serving as the All India General Secretary – Youth Wing of the United Communist Party of India (UCPI).',
        'His political journey began with a childhood question: “Why should the rich and the poor be treated differently?” That question became the foundation of his interest in equality, justice and public life.',
        'Inspired by the teachings of Karl Marx and Friedrich Engels, and guided by his mentor, Comrade Baskaran, he describes his journey as a commitment to addressing inequality and working for public welfare.',
        'Through public engagement, democratic participation and grassroots activism, he advocates for workers, farmers, women, children and economically disadvantaged communities.'
      ],
      beliefTitle: 'A guiding belief',
      quote: 'I did not enter politics in search of power. I entered politics in pursuit of equality.',
      quoteBy: '— Dr. Marxist Sathya',
      visionTitle: 'His vision',
      visionText: 'An India where wealth does not determine dignity, poverty does not restrict opportunity, and justice belongs equally to everyone.',
      valuesTitle: 'Core areas of commitment',
      values: [
        ['01', 'Social Justice', 'Equal dignity, rights and opportunities for all.'],
        ['02', 'Economic Equality', 'Addressing inequality and economic disadvantage.'],
        ['03', 'Workers’ Rights', 'Respect and welfare for working communities.'],
        ['04', 'Human Dignity', 'Protecting the dignity and rights of every individual.']
      ]
    },
    ta: {
      kicker: 'வாழ்க்கைப் பயணம்',
      title: 'வாழ்க்கை வரலாறு',
      subtitle: 'சமத்துவம் மற்றும் சமூக நீதியை நோக்கிய பயணம்.',
      introTitle: 'டாக்டர் மார்க்சிஸ்ட் சத்யா பற்றி',
      paragraphs: [
        'டாக்டர் மார்க்சிஸ்ட் சத்யா, ஐக்கிய இந்திய கம்யூனிஸ்ட் கட்சியின் (UCPI) இளைஞர் அணியின் அகில இந்திய பொதுச் செயலாளராகப் பணியாற்றும் இந்திய கம்யூனிஸ்ட் அரசியல் தலைவர்.',
        '“பணக்காரர்களும் ஏழைகளும் ஏன் வித்தியாசமாக நடத்தப்பட வேண்டும்?” என்ற சிறுவயதுக் கேள்வியே சமத்துவம், நீதி மற்றும் பொதுவாழ்க்கை குறித்த அவரது ஆர்வத்திற்கு அடித்தளமாக அமைந்தது.',
        'கார்ல் மார்க்ஸ் மற்றும் பிரெடெரிக் ஏங்கல்ஸின் சிந்தனைகளால் ஈர்க்கப்பட்டு, தனது வழிகாட்டியான தோழர் பாஸ்கரனின் வழிகாட்டுதலுடன், சமத்துவமின்மையை எதிர்கொண்டு மக்கள் நலனுக்காகப் பணியாற்றுவதைத் தனது பயணத்தின் நோக்கமாகக் குறிப்பிடுகிறார்.',
        'பொதுமக்கள் பங்கேற்பு, ஜனநாயக வழிமுறைகள் மற்றும் அடித்தளச் செயல்பாடுகள் மூலம் தொழிலாளர்கள், விவசாயிகள், பெண்கள், குழந்தைகள் மற்றும் பொருளாதார ரீதியாகப் பின்தங்கிய மக்களின் நலன்களுக்காகக் குரல் கொடுக்கிறார்.'
      ],
      beliefTitle: 'வழிகாட்டும் நம்பிக்கை',
      quote: 'அதிகாரத்தைத் தேடி நான் அரசியலுக்கு வரவில்லை. சமத்துவத்தைத் தேடியே அரசியலுக்கு வந்தேன்.',
      quoteBy: '— டாக்டர் மார்க்சிஸ்ட் சத்யா',
      visionTitle: 'அவரது தொலைநோக்கு',
      visionText: 'செல்வம் ஒருவரின் மாண்பைத் தீர்மானிக்காத, வறுமை வாய்ப்புகளைத் தடுக்காத, அனைவருக்கும் சமமான நீதி கிடைக்கும் இந்தியா.',
      valuesTitle: 'முக்கியக் கொள்கைகள்',
      values: [
        ['01', 'சமூக நீதி', 'அனைவருக்கும் சமமான மாண்பு, உரிமைகள் மற்றும் வாய்ப்புகள்.'],
        ['02', 'பொருளாதார சமத்துவம்', 'சமத்துவமின்மை மற்றும் பொருளாதாரப் பின்தங்கிய நிலையை எதிர்கொள்வது.'],
        ['03', 'தொழிலாளர் உரிமைகள்', 'உழைக்கும் மக்களின் மரியாதை மற்றும் நலன்.'],
        ['04', 'மனித மாண்பு', 'ஒவ்வொரு தனிநபரின் மாண்பையும் உரிமைகளையும் பாதுகாத்தல்.']
      ]
    }
  }

  const t = content[language] || content.en

  return (
    <main className="content-page biography-page">
      <section className="page-banner">
        <div className="page-banner-content">
          <span className="section-kicker">{t.kicker}</span>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </section>

      <section className="biography-page-content section-padding">
        <div className="biography-main">
          <span className="section-kicker">01 / {t.introTitle}</span>
          <h2>{t.introTitle}</h2>

          {t.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <aside className="biography-quote">
          <span className="quote-mark">“</span>
          <h3>{t.beliefTitle}</h3>
          <blockquote>{t.quote}</blockquote>
          <p>{t.quoteBy}</p>
        </aside>
      </section>

      <section className="biography-vision section-padding">
        <span className="section-kicker">02 / {t.visionTitle}</span>
        <h2>{t.visionTitle}</h2>
        <p>{t.visionText}</p>
      </section>

      <section className="biography-values section-padding">
        <div className="section-heading">
          <span className="section-kicker">03 / {t.valuesTitle}</span>
          <h2>{t.valuesTitle}</h2>
        </div>

        <div className="focus-grid">
          {t.values.map(([number, title, description]) => (
            <article className="focus-card" key={number}>
              <span className="focus-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default Biography
