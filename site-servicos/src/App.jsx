import { useState } from 'react';
import { Menu, X, CheckCircle, Phone, ArrowRight, Star } from 'lucide-react';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Dados dos serviços (Edite aqui)
  const services = [
    {
      title: "Consultoria Técnica",
      description: "Análise completa da sua infraestrutura e otimização de processos.",
      icon: <CheckCircle size={32} />
    },
    {
      title: "Desenvolvimento Web",
      description: "Sites modernos, rápidos e otimizados para o Google (SEO).",
      icon: <Star size={32} />
    },
    {
      title: "Manutenção e Suporte",
      description: "Garantia de funcionamento 24/7 para o seu negócio não parar.",
      icon: <Phone size={32} />
    }
  ];

  return (
    <div className="app-container">
      {/* --- Navegação --- */}
      <nav className="navbar">
        <div className="logo">Vinícius</div>
        
        {/* Menu Desktop */}
        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <a href="#inicio" onClick={toggleMenu}>Início</a>
          <a href="#servicos" onClick={toggleMenu}>Serviços</a>
          <a href="#sobre" onClick={toggleMenu}>Sobre</a>
          <a href="#contato" onClick={toggleMenu} className="btn-nav">Contato</a>
        </div>

        {/* Botão Mobile */}
        <button className="menu-btn" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* --- Hero Section (Capa) --- */}
      <section id="inicio" className="hero">
        <div className="hero-content">
          <h1>Transformamos suas ideias em <span className="highlight">Realidade</span></h1>
          <p>Oferecemos as melhores soluções profissionais para alavancar o seu negócio hoje mesmo.</p>
          <div className="hero-buttons">
            <a href="#contato" className="btn-primary">Fazer Orçamento</a>
            <a href="#servicos" className="btn-outline">Conhecer Serviços</a>
          </div>
        </div>
      </section>

      {/* --- Seção de Serviços --- */}
      <section id="servicos" className="services-section">
        <h2>Nossos Serviços</h2>
        <p className="subtitle">Soluções personalizadas para sua necessidade</p>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="icon-box">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contato" className="learn-more">Saiba mais <ArrowRight size={16} /></a>
            </div>
          ))}
        </div>
      </section>

      {/* --- Chamada para Ação (Contato) --- */}
      <section id="contato" className="cta-section">
        <h2>Pronto para começar?</h2>
        <p>Entre em contato agora e receba uma proposta personalizada sem compromisso.</p>
        <button 
          className="btn-whatsapp"
          onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
        >
          <Phone size={20} /> Falar no WhatsApp
        </button>
      </section>

      {/* --- Rodapé --- */}
      <footer className="footer">
        <p>&copy; 2024 Nome da Sua Empresa. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App; 