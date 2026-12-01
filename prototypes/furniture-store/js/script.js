// Sample product data - Rakibah Enterprise
const products = [
    {
        id: 1,
        name: "Modern Sofa Set 3+2",
        category: "Living Room",
        price: 2899,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop",
        description: "Elegant and comfortable modern sofa set (3-seater + 2-seater) perfect for your living room. Features premium fabric upholstery, high-density foam cushions, and sturdy wooden frame. Available in multiple colors. Made with quality materials for lasting comfort."
    },
    {
        id: 2,
        name: "Solid Wood Dining Table Set",
        category: "Dining Room",
        price: 1899,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
        description: "Beautiful handcrafted solid wood dining table that seats 6-8 people. Comes with 6 matching chairs. Made from premium Malaysian hardwood with natural finish. Durable and perfect for family gatherings. Includes free delivery within Alor Setar area."
    },
    {
        id: 3,
        name: "Modern TV Cabinet",
        category: "Living Room",
        price: 899,
        image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&h=600&fit=crop",
        description: "Sleek and modern TV cabinet with multiple storage compartments. Perfect for organizing your entertainment system. Features cable management system, adjustable shelves, and spacious drawers. Available in various finishes to match your decor."
    },
    {
        id: 4,
        name: "Recliner Chair",
        category: "Living Room",
        price: 1299,
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&h=600&fit=crop",
        description: "Premium recliner chair with plush cushions and smooth reclining mechanism. Perfect for relaxation and reading. Features high-quality leather/fabric upholstery, adjustable headrest, and side pockets. Available in multiple colors."
    },
    {
        id: 5,
        name: "Bedroom Wardrobe",
        category: "Bedroom",
        price: 1599,
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
        description: "Spacious 3-door wardrobe with sliding doors. Features hanging space, shelves, and drawers. Made from high-quality MDF board with modern finish. Perfect for organizing your bedroom. Available in white, walnut, and oak finishes."
    },
    {
        id: 6,
        name: "Study Desk Set",
        category: "Office",
        price: 599,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&h=600&fit=crop",
        description: "Complete study desk set with chair. Features spacious work surface, drawers, and bookshelf. Ergonomic design perfect for students and home office. Made from durable materials. Chair includes adjustable height and comfortable padding."
    },
    {
        id: 7,
        name: "Coffee Table Set",
        category: "Living Room",
        price: 699,
        image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=800&h=600&fit=crop",
        description: "Stylish coffee table with matching side tables. Features tempered glass top and storage compartment. Modern design that complements any living room. Durable construction with smooth edges for safety."
    },
    {
        id: 8,
        name: "Queen Size Bed Frame",
        category: "Bedroom",
        price: 999,
        image: "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=800&h=600&fit=crop",
        description: "Modern queen size bed frame with headboard. Features sturdy wooden construction and elegant design. Includes slats for mattress support. Available in various finishes. Perfect for creating a comfortable bedroom retreat."
    }
];

// Sample blog data - Rakibah Enterprise
const blogPosts = [
    {
        id: 1,
        title: "Tips Memilih Sofa yang Sesuai untuk Rumah Anda",
        date: "15 Mac 2024",
        excerpt: "Memilih sofa yang tepat untuk rumah anda boleh menjadi mencabar. Ikuti tips dari Rakibah Enterprise untuk membantu anda membuat pilihan yang terbaik.",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=600&fit=crop"
    },
    {
        id: 2,
        title: "Reka Bentuk Ruang Tamu Moden untuk Rumah Malaysia",
        date: "10 Mac 2024",
        excerpt: "Dapatkan inspirasi untuk mencipta ruang tamu yang selesa dan bergaya dengan idea hiasan dalaman terkini yang sesuai dengan iklim Malaysia.",
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
    },
    {
        id: 3,
        title: "Panduan Membeli Perabot Kayu Berkualiti",
        date: "5 Mac 2024",
        excerpt: "Pelajari cara memilih perabot kayu yang berkualiti tinggi dan tahan lama untuk rumah anda. Tips dari pakar perabot Rakibah Enterprise.",
        image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&h=600&fit=crop"
    }
];

// Sample Instagram images
const instagramImages = [
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=400&h=400&fit=crop"
];

// Shopping cart
let cart = [];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    loadBlogPosts();
    loadInstagramFeed();
    setupEventListeners();
    updateCartCount();
});

// Load products
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">RM ${product.price.toLocaleString()}</div>
            </div>
        `;
        productCard.addEventListener('click', () => openProductModal(product));
        productsGrid.appendChild(productCard);
    });
}

// Load blog posts
function loadBlogPosts() {
    const blogGrid = document.getElementById('blogGrid');
    blogGrid.innerHTML = '';

    blogPosts.forEach(post => {
        const blogCard = document.createElement('div');
        blogCard.className = 'blog-card';
        blogCard.innerHTML = `
            <div class="blog-image">
                <img src="${post.image}" alt="${post.title}" loading="lazy">
            </div>
            <div class="blog-content">
                <div class="blog-date">${post.date}</div>
                <h3 class="blog-title">${post.title}</h3>
                <p class="blog-excerpt">${post.excerpt}</p>
                <a href="#" class="blog-link">Read More →</a>
            </div>
        `;
        blogGrid.appendChild(blogCard);
    });
}

// Load Instagram feed
function loadInstagramFeed() {
    const instagramGrid = document.getElementById('instagramGrid');
    instagramGrid.innerHTML = '';

    instagramImages.forEach(imageUrl => {
        const instagramItem = document.createElement('div');
        instagramItem.className = 'instagram-item';
        instagramItem.innerHTML = `<img src="${imageUrl}" alt="Instagram post" loading="lazy">`;
        instagramGrid.appendChild(instagramItem);
    });
}

// Open product modal
function openProductModal(product) {
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-info">
            <div class="product-category">${product.category}</div>
            <h2>${product.name}</h2>
            <div class="product-price">RM ${product.price.toLocaleString()}</div>
            <p>${product.description}</p>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Tambah ke Troli</button>
        </div>
    `;
    
    modal.classList.add('show');
}

// Close product modal
function closeProductModal() {
    const modal = document.getElementById('productModal');
    modal.classList.remove('show');
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        closeProductModal();
        
        // Show notification
        showNotification(`${product.name} telah ditambah ke troli!`);
    }
}

// Update cart count
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    cartCount.textContent = cart.length;
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #2c2c2c;
        color: white;
        padding: 1rem 2rem;
        border-radius: 4px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Setup event listeners
function setupEventListeners() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close modal when clicking outside
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeProductModal();
            }
        });
    }

    // Close modal button
    const closeModal = document.querySelector('.close-modal');
    if (closeModal) {
        closeModal.addEventListener('click', closeProductModal);
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#contact') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    // Close mobile menu if open
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // Cart button
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                alert(`Anda mempunyai ${cart.length} item dalam troli!\n\nItem:\n${cart.map(item => `- ${item.name} (RM ${item.price.toLocaleString()})`).join('\n')}\n\nJumlah: RM ${cart.reduce((sum, item) => sum + item.price, 0).toLocaleString()}\n\nSila hubungi kami untuk membuat pesanan!`);
            } else {
                alert('Troli anda kosong. Mula membeli-belah sekarang!');
            }
        });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Terima kasih! Mesej anda telah dihantar. Kami akan menghubungi anda tidak lama lagi.');
            contactForm.reset();
        });
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

