
function Footer({ language }) {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Dr. Marxist Sathya</p>

      <p>
        {language === 'en'
          ? 'Public Profile | United Communist Party of India'
          : 'பொது சுயவிவரம் | இந்திய ஐக்கிய கம்யூனிஸ்ட் கட்சி'}
      </p>

      <a href="#top">
        {language === 'en' ? 'BACK TO TOP ↑' : 'மேலே செல்ல ↑'}
      </a>
    </footer>
  )
}

export default Footer
