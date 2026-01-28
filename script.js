// ==========================================
// 🚀 TELEGRAM WEB APP INITIALIZATION
// ==========================================
let tg = window.Telegram?.WebApp;
if (tg) {
  tg.expand();
  tg.ready();

  if (tg.enableClosingConfirmation) {
    tg.enableClosingConfirmation();
  }

  document.documentElement.style.setProperty('--tg-theme-bg-color', tg.themeParams.bg_color || '#1a1a2e');
  document.documentElement.style.setProperty('--tg-theme-text-color', tg.themeParams.text_color || '#ffffff');
  document.documentElement.style.setProperty('--tg-theme-hint-color', tg.themeParams.hint_color || '#aaaaaa');

  console.log('✅ Telegram WebApp initialisé');
}

// ==========================================
// 📦 DONNÉES PRODUITS - AVEC VRAIES IMAGES
// ==========================================
const products = [
  {
    id: 16,
    name: "JNR 16K Puff",
    price: 10,
    puffs: "16000 bouffées",
    nicotine: "2%",
    battery: "Rechargeable USB-C",
    image: "16k.jpg",
    flavors: ["🍓 Fraise", "🥭 Mangue", "🥤 Cola", "❄️ Ice", "🍉 Pastèque", "🍇 Raisin", "🍒 Cerise"]
  },
  {
    id: 18,
    name: "JNR 18K Puff",
    price: 10,
    puffs: "18000 bouffées",
    nicotine: "2%",
    battery: "Rechargeable USB-C",
    image: "18k.jpg",
    flavors: ["🍓 Fraise Ice", "🫐 Blueberry", "⚡ Energy Drink", "🌿 Menthe", "🍒 Cerise", "🍋 Citron", "🍑 Pêche"]
  }
];

// ==========================================
// 📱 AFFICHER LES PRODUITS
// ==========================================
function displayProducts(filter = 'all') {
  const container = document.getElementById('products-container');

  const filtered = filter === 'all' 
    ? products 
    : products.filter(p => {
        if (filter === '16k') return p.id === 16;
        if (filter === '18k') return p.id === 18;
        return true;
      });

  if (filtered.length === 0) {
    container.innerHTML = '<div class="loading">Aucun produit</div>';
    return;
  }

  container.innerHTML = filtered.map(p => `
    <div class="card" onclick="showProduct(${p.id})">
      <img src="${p.image}" alt="${p.name}" onerror="this.src='bg.jpg'">
      <h2>${p.name}</h2>
      <div class="card-info">
        <span class="card-price">${p.price}€</span>
        <span class="card-puffs">${p.puffs}</span>
      </div>
    </div>
  `).join('');
}

// ==========================================
// 🎯 AFFICHER DÉTAILS PRODUIT (MODAL)
// ==========================================
function showProduct(id) {
  if (tg?.HapticFeedback) {
    try {
      tg.HapticFeedback.impactOccurred('medium');
    } catch (e) {}
  }

  const product = products.find(p => p.id === id);
  if (!product) return;

  const html = `
    <img src="${product.image}" alt="${product.name}">
    <h2>${product.name}</h2>
    <div class="product-price-big">${product.price}€</div>

    <div class="product-info-item">
      <strong>📦 Capacité :</strong> ${product.puffs}
    </div>
    <div class="product-info-item">
      <strong>⚡ Nicotine :</strong> ${product.nicotine}
    </div>
    <div class="product-info-item">
      <strong>🔋 Batterie :</strong> ${product.battery}
    </div>
    <div class="product-info-item">
      <strong>🍓 Saveurs disponibles :</strong><br>
      ${product.flavors.join(' • ')}
    </div>

    <p style="margin-top: 25px; text-align: center; font-size: 1.1rem; color: #aaa;">
      💬 Contacte-moi sur <strong style="color: #667eea;">Snap : enzoxr.59</strong>
    </p>
  `;

  document.getElementById('modal-product-details').innerHTML = html;
  document.getElementById('product-modal').classList.add('active');
}

function closeProductModal() {
  document.getElementById('product-modal').classList.remove('active');
}

document.addEventListener('click', (e) => {
  const modal = document.getElementById('product-modal');
  if (e.target === modal) closeProductModal();
});

// ==========================================
// 🎛️ FILTRES CATÉGORIES
// ==========================================
function setupFilters() {
  const buttons = document.querySelectorAll('.cat');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (tg?.HapticFeedback) {
        try { tg.HapticFeedback.impactOccurred('light'); } catch (e) {}
      }

      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.cat;
      displayProducts(cat);
    });
  });
}

// ==========================================
// 🧭 NAVIGATION TABS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const navItems = document.querySelectorAll('.nav-item[data-tab]');

  navItems.forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.tab;

      if (tg?.HapticFeedback) {
        try { tg.HapticFeedback.impactOccurred('light'); } catch (e) {}
      }

      navItems.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.tab-content').forEach(t => {
        t.classList.remove('active');
        t.scrollTop = 0;
      });

      const target = document.getElementById(`tab-${tab}`);
      if (target) target.classList.add('active');
    });
  });
});

// ==========================================
// 🎵 GESTION MUSIQUE - DÉMARRE AU 1ER CLIC
// ==========================================
let audioStarted = false;
let audioPlaying = false;

document.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById('intro-audio');
  const soundBtn = document.getElementById('sound-toggle');

  if (!audio) return;

  // Fonction pour démarrer l'audio au PREMIER clic
  function startAudioOnFirstClick() {
    if (!audioStarted) {
      audio.muted = false;
      audio.play()
        .then(() => {
          console.log('🎵 Musique démarrée au premier clic !');
          audioStarted = true;
          audioPlaying = true;
          soundBtn.innerHTML = '🔊';
        })
        .catch(err => {
          console.log('⏸️ Audio bloqué par le navigateur:', err);
        });
    }
  }

  // DÉMARRER AU 1ER CLIC N'IMPORTE OÙ sur la page
  document.body.addEventListener('click', startAudioOnFirstClick, { once: true });
  document.body.addEventListener('touchstart', startAudioOnFirstClick, { once: true });

  // Bouton son pour TOGGLE (ON/OFF)
  soundBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Si l'audio n'a jamais été démarré, on le démarre
    if (!audioStarted) {
      audio.muted = false;
      audio.play()
        .then(() => {
          audioStarted = true;
          audioPlaying = true;
          soundBtn.innerHTML = '🔊';
        })
        .catch(() => {});
    } 
    // Sinon, on toggle ON/OFF
    else {
      if (audio.paused) {
        audio.play().catch(() => {});
        soundBtn.innerHTML = '🔊';
        audioPlaying = true;
      } else {
        audio.pause();
        soundBtn.innerHTML = '🔇';
        audioPlaying = false;
      }
    }

    if (tg?.HapticFeedback) {
      try { tg.HapticFeedback.impactOccurred('light'); } catch (e) {}
    }
  });
});

// ==========================================
// 🎬 SPLASH SCREEN AVEC BELLE ANIMATION
// ==========================================
window.addEventListener('load', () => {
  const splash = document.getElementById('splash');
  if (!splash) return;

  // Durée totale : 3.5 secondes
  setTimeout(() => {
    // Ajouter la classe pour l'animation de disparition
    splash.classList.add('fade-out');

    // Supprimer complètement après l'animation
    setTimeout(() => {
      splash.remove();
      console.log('✨ Splash screen terminé !');
    }, 1000); // 1 seconde pour l'animation de fade-out

  }, 2500); // 2.5 secondes d'affichage
});

// ==========================================
// 🚀 INITIALISATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  displayProducts();
  setupFilters();
  console.log('✅ App initialisée - Logo + Musique au 1er clic !');
});
