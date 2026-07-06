import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [reservations, setReservations] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [space, setSpace] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);
  const [expandedCard, setExpandedCard] = useState(null);

  // ===== ESPACIOS DEL RESTAURANTE =====
  const spaces = [
    {
      id: 'salon-principal',
      name: 'Salón Principal',
      capacity: 50,
      icon: '🏛️',
      image: '/images/salon-principal.jpeg',
      description: 'Amplio salón con iluminación natural y ambiente elegante'
    },
    {
      id: 'terraza',
      name: 'Terraza',
      capacity: 30,
      icon: '🌅',
      image: '/images/terraza.jpeg',
      description: 'Disfruta al aire libre con vista al jardín'
    },
    {
      id: 'vip',
      name: 'Salón VIP',
      capacity: 15,
      icon: '⭐',
      image: '/images/vip.jpeg',
      description: 'Espacio exclusivo con atención personalizada'
    },
    {
      id: 'jardin',
      name: 'Jardín',
      capacity: 25,
      icon: '🌿',
      image: '/images/jardin.jpeg',
      description: 'Rodeado de naturaleza y vegetación'
    },
    {
      id: 'barra',
      name: 'Barra Central',
      capacity: 10,
      icon: '🍷',
      image: '/images/barra.jpeg',
      description: 'Ideal para disfrutar de cócteles y tapas'
    },
    {
      id: 'mezzanine',
      name: 'Mezzanine',
      capacity: 20,
      icon: '🏗️',
      image: '/images/mezzanine.jpeg',
      description: 'Vista privilegiada de todo el restaurante'
    }
  ];

  // ===== CARRUSEL DE COMIDAS =====
  const slides = [
    {
      image: '/images/ceviche.jpeg',
      title: 'Ceviche Peruano',
      description: 'El plato bandera del Perú, fresco y lleno de sabor'
    },
    {
      image: '/images/Lomo saltado.jpeg',
      title: 'Lomo Saltado',
      description: 'Carne salteada con verduras y papas fritas'
    },
    {
      image: '/images/Aji de Gallina.jpeg',
      title: 'Ají de Gallina',
      description: 'Crema de ají con pollo deshilachado, un clásico'
    },
    {
      image: '/images/Causa rellena.jpeg',
      title: 'Causa Rellena',
      description: 'Capa de papa amarilla con relleno de pollo o atún'
    },
    {
      image: '/images/Anticuchos.jpeg',
      title: 'Anticuchos',
      description: 'Corazón de res marinado en ají y comino'
    },
    {
      image: '/images/Pollo a la bras.jpeg',
      title: 'Pollo a la Brasa',
      description: 'Pollo asado con papas y ensalada'
    }
  ];

  // ===== MENÚ DEL RESTAURANTE =====
  const menuItems = [
    { category: '🍽️ Entradas', items: ['Causa Rellena', 'Anticuchos', 'Tequeños', 'Papas a la Huancaína'] },
    { category: '🥘 Platos Principales', items: ['Ceviche Clásico', 'Lomo Saltado', 'Ají de Gallina', 'Seco de Res', 'Pollo a la Brasa'] },
    { category: '🐟 Pescados', items: ['Pescado a lo Macho', 'Jalea', 'Chicharrón de Pescado'] },
    { category: '🥩 Carnes', items: ['Bistec a lo Pobre', 'Chancho al Horno', 'Carapulcra'] },
    { category: '🍚 Acompañamientos', items: ['Arroz con Mariscos', 'Tacu Tacu', 'Papas Fritas', 'Yuca Frita'] },
    { category: '🥤 Bebidas', items: ['Chicha Morada', 'Maracuya', 'Inca Kola', 'Cerveza Artesanal', 'Vino Tinto'] },
    { category: '🍨 Postres', items: ['Suspiro Limeño', 'Picarones', 'Mazamorra Morada', 'Arroz con Leche'] },
  ];

  // ===== useEffect =====
  useEffect(() => {
    const saved = localStorage.getItem('reservations');
    if (saved) {
      setReservations(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('reservations', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  // ===== FUNCIONES =====
  const toggleExpand = (id) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const goToReservas = () => {
    setActiveTab('reservas');
    setExpandedCard(null);
  };

  const isSpaceOccupied = (spaceId, date, time) => {
    return reservations.some(res =>
      res.space === spaceId &&
      res.date === date &&
      res.time === time
    );
  };

  const addReservation = (e) => {
    e.preventDefault();

    if (!customerName || !phone || !email) {
      alert('⚠️ Por favor, completa todos los campos obligatorios.');
      return;
    }

    if (!space) {
      alert('⚠️ Por favor, selecciona un espacio.');
      return;
    }

    if (!date) {
      alert('⚠️ Por favor, selecciona una fecha.');
      return;
    }

    if (isSpaceOccupied(space, date, time)) {
      alert(`⚠️ ${spaces.find(s => s.id === space)?.name} ya está reservado para esta fecha y hora.`);
      return;
    }

    const newReservation = {
      id: Date.now(),
      customerName,
      phone,
      email,
      date,
      time,
      guests,
      space,
      specialRequests
    };

    setReservations([...reservations, newReservation]);
    alert(`✅ ¡Reserva creada exitosamente en ${spaces.find(s => s.id === space)?.name}!`);

    setCustomerName('');
    setPhone('');
    setEmail('');
    setSpecialRequests('');
    setDate('');
    setSpace('');
  };

  const deleteReservation = (id) => {
    if (window.confirm('¿Estás seguro de cancelar esta reserva?')) {
      setReservations(reservations.filter(r => r.id !== id));
    }
  };

  const getSpaceName = (spaceId) => {
    return spaces.find(s => s.id === spaceId)?.name || spaceId;
  };

  const getSpaceIcon = (spaceId) => {
    return spaces.find(s => s.id === spaceId)?.icon || '🍽️';
  };

  // ===== RENDERIZAR CONTENIDO =====
  const renderContent = () => {
    switch (activeTab) {
      case 'inicio':
        return (
          <div className="inicio-container">
            <div className="hero-section">
              <h2>🍽️ Bienvenido a Duo Sazón</h2>
              <p className="hero-description">
                Disfruta de la mejor comida peruana en un ambiente acogedor.
                Reserva tu mesa y vive una experiencia gastronómica única.
              </p>
            </div>

            <div className="carousel-container">
              <div className="carousel">
                <div className="carousel-slides" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                  {slides.map((slide, index) => (
                    <div key={index} className="carousel-slide">
                      <img src={slide.image} alt={slide.title} className="carousel-image" />
                      <div className="carousel-caption">
                        <h3>{slide.title}</h3>
                        <p>{slide.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="carousel-btn prev" onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}>❮</button>
                <button className="carousel-btn next" onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}>❯</button>
              </div>
              <div className="carousel-dots">
                {slides.map((_, index) => (
                  <span
                    key={index}
                    className={`dot ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(index)}
                  ></span>
                ))}
              </div>
            </div>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-header" onClick={() => toggleExpand('reserva')}>
                  <span className="feature-icon">🍽️</span>
                  <h3>Reserva tu Mesa</h3>
                  <span className="expand-icon">{expandedCard === 'reserva' ? '▲' : '▼'}</span>
                </div>
                <div className={`feature-content ${expandedCard === 'reserva' ? 'expanded' : ''}`}>
                  <p>Elige entre 6 espacios exclusivos para tu evento:</p>
                  <ul>
                    <li>🏛️ Salón Principal - 50 comensales</li>
                    <li>🌅 Terraza - 30 comensales</li>
                    <li>⭐ Salón VIP - 15 comensales</li>
                    <li>🌿 Jardín - 25 comensales</li>
                    <li>🍷 Barra Central - 10 comensales</li>
                    <li>🏗️ Mezzanine - 20 comensales</li>
                  </ul>
                  <button className="feature-link-btn" onClick={goToReservas}>
                    📋 Haz tu reserva ahora
                  </button>
                </div>
              </div>

              <div className="feature-card">
                <div className="feature-header" onClick={() => toggleExpand('gestion')}>
                  <span className="feature-icon">📅</span>
                  <h3>Gestión de Reservas</h3>
                  <span className="expand-icon">{expandedCard === 'gestion' ? '▲' : '▼'}</span>
                </div>
                <div className={`feature-content ${expandedCard === 'gestion' ? 'expanded' : ''}`}>
                  <p>Administra todas tus reservas de forma sencilla:</p>
                  <ul>
                    <li>✅ Crear nuevas reservas</li>
                    <li>📋 Ver todas tus reservas</li>
                    <li>❌ Cancelar reservas fácilmente</li>
                    <li>💾 Guardado automático</li>
                    <li>📅 Calendario interactivo</li>
                  </ul>
                  <button className="feature-link-btn" onClick={goToReservas}>
                    📊 Ver todas las reservas
                  </button>
                </div>
              </div>
            </div>

            <div className="spaces-gallery">
              <h2>🏛️ Nuestros Espacios</h2>
              <div className="spaces-gallery-grid">
                {spaces.map((s) => (
                  <div key={s.id} className="space-gallery-card">
                    <div className="space-gallery-image">
                      <img src={s.image} alt={s.name} />
                    </div>
                    <div className="space-gallery-info">
                      <h4>{s.icon} {s.name}</h4>
                      <p>{s.description}</p>
                      <span className="space-capacity-badge">👥 {s.capacity} comensales</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'reservas':
        return (
          <div className="dashboard">
            <div className="form-container">
              <h2>📋 Nueva Reserva</h2>
              <form onSubmit={addReservation}>
                <div className="form-group">
                  <label>Nombre del Cliente *</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ej: Juan Pérez"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Teléfono *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej: 987654321"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Ej: juan@email.com"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Fecha *</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Hora</label>
                    <select value={time} onChange={(e) => setTime(e.target.value)}>
                      <option value="12:00">12:00</option>
                      <option value="12:30">12:30</option>
                      <option value="13:00">13:00</option>
                      <option value="13:30">13:30</option>
                      <option value="14:00">14:00</option>
                      <option value="14:30">14:30</option>
                      <option value="15:00">15:00</option>
                      <option value="19:00">19:00</option>
                      <option value="19:30">19:30</option>
                      <option value="20:00">20:00</option>
                      <option value="20:30">20:30</option>
                      <option value="21:00">21:00</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Comensales</label>
                    <input
                      type="number"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      min="1"
                      max="50"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Selecciona tu Espacio *</label>
                  <div className="spaces-grid">
                    {spaces.map((s) => {
                      const isOccupied = isSpaceOccupied(s.id, date, time);
                      return (
                        <div
                          key={s.id}
                          className={`space-card ${space === s.id ? 'selected' : ''} ${isOccupied ? 'occupied' : ''}`}
                          onClick={() => !isOccupied && setSpace(s.id)}
                        >
                          <div className="space-card-image">
                            <img src={s.image} alt={s.name} />
                          </div>
                          <span className="space-name">{s.icon} {s.name}</span>
                          <span className="space-capacity">👥 {s.capacity} comensales</span>
                          {isOccupied && <span className="space-occupied">❌ Ocupado</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="form-group">
                  <label>Peticiones Especiales</label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Alergias, celebraciones, preferencias..."
                    rows="2"
                  />
                </div>

                <button type="submit" className="btn-submit">
                  🍽️ Crear Reserva
                </button>
              </form>
            </div>

            <div className="list-container">
              <h2>📊 Mis Reservas</h2>
              <p className="total-reservas">Total: {reservations.length} reservas</p>
              {reservations.length === 0 ? (
                <div className="empty-state">
                  <p>📋 No hay reservas registradas</p>
                </div>
              ) : (
                <div className="reservations-list">
                  {reservations.map((res) => (
                    <div key={res.id} className="reservation-card">
                      <div className="card-header">
                        <h3 className="customer-name">{res.customerName}</h3>
                        <span className="badge-time">⏰ {res.time}</span>
                      </div>
                      <div className="card-details">
                        <p>📞 {res.phone}</p>
                        <p>📧 {res.email}</p>
                        <p>📅 {res.date}</p>
                        <p>{getSpaceIcon(res.space)} {getSpaceName(res.space)}</p>
                        <p>👥 {res.guests} comensales</p>
                        {res.specialRequests && (
                          <p className="special">💬 {res.specialRequests}</p>
                        )}
                      </div>
                      <button
                        className="btn-delete"
                        onClick={() => deleteReservation(res.id)}
                      >
                        ✕ Cancelar reserva
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );

      case 'horario':
        return (
          <div className="horario-container">
            <h2>🕐 Horario de Atención</h2>
            <div className="horario-grid">
              <div className="horario-card">
                <h3>📅 Lunes a Viernes</h3>
                <p>🍳 Almuerzo: 12:00 - 15:30</p>
                <p>🍽️ Cena: 19:00 - 23:00</p>
              </div>
              <div className="horario-card">
                <h3>📅 Sábado</h3>
                <p>🍳 Almuerzo: 12:00 - 16:00</p>
                <p>🍽️ Cena: 19:00 - 23:30</p>
              </div>
              <div className="horario-card">
                <h3>📅 Domingo</h3>
                <p>🍳 Almuerzo: 12:00 - 16:00</p>
                <p>🍽️ Cena: 19:00 - 22:30</p>
              </div>
            </div>
            <div className="horario-info">
              <p>📍 Dirección: Av. Principal 123, Miraflores, Lima - Perú</p>
              <p>📞 Teléfono: (01) 555-1234</p>
              <p>📧 Email: info@duosazon.com</p>
            </div>
          </div>
        );

      case 'calendario':
        return (
          <div className="calendario-container">
            <h2>📅 Calendario de Reservas</h2>
            <div className="calendario-grid">
              {reservations.length === 0 ? (
                <div className="empty-state">
                  <p>📋 No hay reservas programadas</p>
                </div>
              ) : (
                reservations.map((res) => (
                  <div key={res.id} className="calendario-card">
                    <div className="calendario-date">
                      <span className="day">{new Date(res.date).getDate()}</span>
                      <span className="month">{new Date(res.date).toLocaleString('es', { month: 'short' })}</span>
                    </div>
                    <div className="calendario-info">
                      <h4>{res.customerName}</h4>
                      <p>⏰ {res.time}</p>
                      <p>{getSpaceIcon(res.space)} {getSpaceName(res.space)}</p>
                      <p>👥 {res.guests} comensales</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );

      default:
        return <div>Página no encontrada</div>;
    }
  };

  // ===== RETURN PRINCIPAL =====
  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <h1>🍽️ Duo Sazón</h1>
            <p className="subtitle">Comida Peruana</p>
          </div>
          <nav className="nav-menu">
            <ul>
              <li>
                <button
                  className={`nav-btn ${activeTab === 'inicio' ? 'active' : ''}`}
                  onClick={() => setActiveTab('inicio')}
                >
                  🏠 Inicio
                </button>
              </li>
              <li>
                <button
                  className={`nav-btn ${activeTab === 'reservas' ? 'active' : ''}`}
                  onClick={() => setActiveTab('reservas')}
                >
                  📋 Reservas
                </button>
              </li>
              <li>
                <button
                  className={`nav-btn ${activeTab === 'horario' ? 'active' : ''}`}
                  onClick={() => setActiveTab('horario')}
                >
                  🕐 Horario
                </button>
              </li>
              <li>
                <button
                  className={`nav-btn ${activeTab === 'calendario' ? 'active' : ''}`}
                  onClick={() => setActiveTab('calendario')}
                >
                  📅 Calendario
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="main-content">
        <div className="container">
          {renderContent()}
        </div>
      </main>

      <div className="floating-menu">
        <button
          className="floating-btn"
          onClick={() => setShowFloatingMenu(!showFloatingMenu)}
        >
          {showFloatingMenu ? '✕' : '☰'}
        </button>
        {showFloatingMenu && (
          <div className="floating-options">
            <button
              className="floating-option"
              onClick={() => {
                setShowMenu(true);
                setShowFloatingMenu(false);
              }}
            >
              📖 Carta
            </button>
            <button
              className="floating-option"
              onClick={() => {
                setShowLocation(true);
                setShowFloatingMenu(false);
              }}
            >
              📍 Ubicación
            </button>
            <button
              className="floating-option"
              onClick={() => {
                setActiveTab('reservas');
                setShowFloatingMenu(false);
              }}
            >
              📋 Reservar
            </button>
          </div>
        )}
      </div>

      {showMenu && (
        <div className="modal-overlay" onClick={() => setShowMenu(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowMenu(false)}>✕</button>
            <h2>📖 Nuestra Carta</h2>
            <p className="modal-subtitle">Comida Peruana Auténtica</p>
            <div className="menu-grid">
              {menuItems.map((category, index) => (
                <div key={index} className="menu-category">
                  <h3>{category.category}</h3>
                  <ul>
                    {category.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showLocation && (
        <div className="modal-overlay" onClick={() => setShowLocation(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowLocation(false)}>✕</button>
            <h2>📍 Nuestra Ubicación</h2>
            <p className="modal-subtitle">Av. Principal 123, Miraflores, Lima - Perú</p>
            <div className="location-info">
              <div className="location-details">
                <p>🗺️ Estamos en el corazón de Miraflores</p>
                <p>🚗 Estacionamiento privado disponible</p>
                <p>🚇 Cerca al Metropolitano - Estación Benavides</p>
                <p>📞 (01) 555-1234</p>
                <p>📧 info@duosazon.com</p>
              </div>
              <div className="location-map">
                <div className="map-placeholder">
                  <span>📍</span>
                  <p>Duo Sazón</p>
                  <p className="map-address">Av. Principal 123, Miraflores</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="footer">
        <p>© 2026 Duo Sazón - Comida Peruana</p>
      </footer>
    </div>
  );
}

export default App;