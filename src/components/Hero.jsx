import { Link } from 'react-router-dom';

export default function Hero() {
  const scrollToCategories = (e) => {
    e.preventDefault();
    const element = document.getElementById('categorias');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '520px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#09090b',
        backgroundImage: `linear-gradient(rgba(9, 9, 11, 0.72), rgba(9, 9, 11, 0.85)), url('/img/hero-register.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#ffffff',
        padding: '3rem 2rem',
        boxSizing: 'border-box',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '900px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <span
          style={{
            color: '#a3e635',
            fontFamily: 'monospace',
            letterSpacing: '0.2em',
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '0.75rem',
            fontWeight: 'bold',
          }}
        >
          KULT STUDIO // STREETWEAR &amp; TECHWEAR
        </span>

        <h1
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: '900',
            lineHeight: 1.05,
            margin: '0 0 1.25rem 0',
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
            color: '#a3e635',
          }}
        >
          ESTILO URBANO
        </h1>

        <p
          style={{
            color: '#d4d4d8',
            fontSize: '1.05rem',
            maxWidth: '540px',
            lineHeight: 1.6,
            margin: '0 auto 2rem auto',
          }}
        >
          Explora la nueva colección de alta rotación: hoodies heavyweight,
          camisetas gráficas y accesorios diseñados para destacar en la calle.
        </p>

        <div
          style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <Link
            to="/catalogo"
            style={{
              backgroundColor: '#a3e635',
              color: '#09090b',
              fontWeight: '800',
              padding: '0.9rem 2rem',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontSize: '0.85rem',
              border: '2px solid #a3e635',
            }}
          >
            Explorar Catálogo
          </Link>

          <a
            href="#categorias"
            onClick={scrollToCategories}
            style={{
              backgroundColor: 'transparent',
              color: '#ffffff',
              fontWeight: '700',
              padding: '0.9rem 2rem',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontSize: '0.85rem',
              border: '2px solid #ffffff',
              cursor: 'pointer',
            }}
          >
            Ver Categorías
          </a>
        </div>
      </div>
    </section>
  );
}