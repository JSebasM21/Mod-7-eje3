class MasonryGallery {
    constructor() {
        this.gallery = document.getElementById('galleryGrid');
        this.notificationArea = document.getElementById('notificationArea');
        
        // Configuración de tamaños
        this.sizeConfig = {
            'normal': { class: '', probability: 0.4 },
            'tall': { class: 'card-tall', probability: 0.25 },
            'wide': { class: 'card-wide', probability: 0.2 },
            'big': { class: 'card-big', probability: 0.15 }
        };
        
        // Categorías de imágenes
        this.imageCategories = [
            { category: 'naturaleza', ids: [10, 11, 12, 13, 14] },
            { category: 'animales', ids: [15, 16, 17, 18, 19] },
            { category: 'ciudad', ids: [20, 21, 22, 23, 24] }
        ];
        
        this.cardCounter = 6;
        this.likedCards = new Set();
        
        this.init();
    }
    
    init() {
        console.log('🚀 Galería Masonry Inicializada');
        this.setupEventListeners();
        this.updateStats();
    }

    setupEventListeners() {
        // Filtros de tamaño
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilterClick(e));
        });

        // Tamaño del grid
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleGridSizeClick(e));
        });

        // Botones de acción
        document.getElementById('redistributeBtn').addEventListener('click', () => this.redistributeCards());
        document.getElementById('addCardBtn').addEventListener('click', () => this.addRandomCard());
        document.getElementById('shuffleBtn').addEventListener('click', () => this.shuffleCards());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetGallery());
    }

    handleFilterClick(e) {
        const filter = e.currentTarget.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.currentTarget.classList.add('active');
        this.filterCards(filter);
    }

    filterCards(filter) {
        const cards = this.gallery.querySelectorAll('.card');
        cards.forEach(card => {
            const cardSize = card.dataset.size;
            if (filter === 'all' || cardSize === filter) {
                card.classList.remove('hidden');
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.classList.add('hidden');
                }, 300);
            }
        });
        this.updateStats();
    }

    handleGridSizeClick(e) {
        const size = e.currentTarget.dataset.size;
        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.currentTarget.classList.add('active');
        this.gallery.className = 'gallery-grid';
        if (size !== 'medium') {
            this.gallery.classList.add(size);
        }
        document.getElementById('gridSize').textContent = size;
    }

    redistributeCards() {
        const cards = this.gallery.querySelectorAll('.card:not(.hidden)');
        cards.forEach((card, index) => {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '0.5';
            card.style.transform = 'scale(0.95) rotate(1deg)';
        });
        setTimeout(() => {
            cards.forEach(card => {
                Object.values(this.sizeConfig).forEach(config => {
                    if (config.class) {
                        card.classList.remove(config.class);
                    }
                });
                const newSize = this.getRandomSize();
                card.classList.add(this.sizeConfig[newSize].class);
                card.dataset.size = newSize;
                const sizeLabel = card.querySelector('.card-size');
                if (sizeLabel) {
                    sizeLabel.textContent = newSize;
                }
            });
            this.showNotification('🎲 Tarjetas redistribuidas', 'success');
        }, 300);
    }

    addRandomCard() {
        this.cardCounter++;
        const newId = this.cardCounter;
        const size = this.getRandomSize();
        const category = this.imageCategories[Math.floor(Math.random() * this.imageCategories.length)];
        const imageId = category.ids[Math.floor(Math.random() * category.ids.length)];
        const dimensions = {
            'normal': '400/400',
            'tall': '400/600',
            'wide': '600/400',
            'big': '800/800'
        };
        const newCard = document.createElement('article');
        newCard.className = `card ${this.sizeConfig[size].class}`;
        newCard.dataset.id = newId;
        newCard.dataset.size = size;
        newCard.style.opacity = '0';
        newCard.style.transform = 'translateY(30px) scale(0.9)';
        newCard.innerHTML = `
            <figure>
                <img src="https://picsum.photos/id/${imageId}/${dimensions[size]}" alt="Imagen aleatoria" loading="lazy">
            </figure>
            <div class="card-content">
                <h3>Imagen ${newId}</h3>
                <p>Descripción generada</p>
                <div class="card-meta">
                    <span class="card-size">${size}</span>
                    <span class="card-id">#${String(newId).padStart(3, '0')}</span>
                </div>
            </div>
            <div class="card-actions">
                <button class="card-btn like-btn">
                    <i class="far fa-heart"></i> Me gusta
                </button>
                <button class="card-btn delete-btn">
                    <i class="far fa-trash-alt"></i>
                </button>
            </div>
        `;
        this.gallery.appendChild(newCard);
        setTimeout(() => {
            newCard.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
            newCard.style.opacity = '1';
            newCard.style.transform = 'translateY(0) scale(1)';
        }, 100);
        this.showNotification('🆕 Nueva tarjeta añadida', 'success');
        this.updateStats();
    }

    shuffleCards() {
        const cards = Array.from(this.gallery.querySelectorAll('.card:not(.hidden)'));
        const container = this.gallery;
        cards.forEach(card => {
            card.style.transition = 'all 0.3s ease';
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
        });
        setTimeout(() => {
            for (let i = cards.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [cards[i], cards[j]] = [cards[j], cards[i]];
            }
            cards.forEach(card => {
                container.appendChild(card);
            });
            setTimeout(() => {
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, index * 50);
                });
            }, 100);
            this.showNotification('🔀 Tarjetas mezcladas', 'success');
        }, 300);
    }

    resetGallery() {
        if (!confirm('¿Estás seguro de que quieres reiniciar la galería?')) {
            return;
        }
        this.cardCounter = 6;
        this.likedCards.clear();
        this.gallery.innerHTML = '';
        this.updateStats();
    }

    getRandomSize() {
        const random = Math.random();
        let cumulative = 0;
        for (const [size, config] of Object.entries(this.sizeConfig)) {
            cumulative += config.probability;
            if (random < cumulative) {
                return size;
            }
        }
        return 'normal';
    }

    updateStats() {
        const cards = this.gallery.querySelectorAll('.card');
        const visibleCards = this.gallery.querySelectorAll('.card:not(.hidden)');
        document.getElementById('totalCards').textContent = cards.length;
        document.getElementById('visibleCards').textContent = visibleCards.length;
        document.getElementById('likedCards').textContent = this.likedCards.size;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        const icons = {
            'success': 'fas fa-check-circle',
            'error': 'fas fa-exclamation-circle',
            'warning': 'fas fa-exclamation-triangle',
            'info': 'fas fa-info-circle'
        };
        notification.innerHTML = `
            <i class="${icons[type]}"></i>
            <div class="notification-content">
                <div class="notification-title">${type.charAt(0).toUpperCase() + type.slice(1)}</div>
                <div class="notification-message">${message}</div>
            </div>
            <button class="notification-close">&times;</button>
        `;
        this.notificationArea.appendChild(notification);
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        });
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.opacity = '0';
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
}

// Inicializar la galería cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.masonryGallery = new MasonryGallery();
});
