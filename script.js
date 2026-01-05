document.addEventListener('DOMContentLoaded', function() {
    console.log('Al-Barakah website script starting...');
    
    // Initialize Feather Icons
    if (typeof feather !== 'undefined') {
        feather.replace();
        console.log('Feather icons initialized');
    } else {
        console.warn('Feather icons not loaded');
    }
    
    // Shopping Cart functionality
    let cart = [];

    // Create cart UI
    function createCartUI() {
        const cartHTML = `
            <div id="cart-sidebar" class="fixed top-0 right-0 h-full w-80 bg-black transform translate-x-full transition-transform duration-300 z-50 border-l border-amber-800">
                <div class="p-4 border-b border-amber-800">
                    <div class="flex justify-between items-center">
                        <h3 class="text-xl font-bold text-amber-400">Your Order</h3>
                        <button id="close-cart" class="text-amber-500 hover:text-amber-400">
                            <i data-feather="x"></i>
                        </button>
                    </div>
                </div>
                <div id="cart-items" class="p-4 flex-1 overflow-y-auto max-h-96">
                    <p class="text-amber-200 text-center">Your cart is empty</p>
                </div>
                <div class="p-4 border-t border-amber-800">
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-amber-300 font-bold">Total:</span>
                        <span id="cart-total" class="text-amber-400 font-bold">$0</span>
                    </div>
                    <button id="checkout-btn" class="w-full py-2 bg-amber-700 hover:bg-amber-600 rounded-lg transition-colors disabled:opacity-50" disabled>
                        Proceed to Checkout
                    </button>
                </div>
            </div>
            <div id="cart-overlay" class="fixed inset-0 bg-black bg-opacity-50 z-40 hidden"></div>
            <button id="cart-toggle" class="fixed bottom-4 right-4 bg-amber-700 hover:bg-amber-600 text-white p-3 rounded-full shadow-lg transition-all z-30">
                <i data-feather="shopping-cart"></i>
                <span id="cart-count" class="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center hidden">0</span>
            </button>
        `;
        document.body.insertAdjacentHTML('beforeend', cartHTML);
        feather.replace();
    }
    
    // Add interactive loading animation
    function showLoading() {
        const loader = document.createElement('div');
        loader.id = 'loading-overlay';
        loader.className = 'fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50';
        loader.innerHTML = `
            <div class="text-center">
                <div class="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-400 mx-auto mb-4"></div>
                <p class="text-amber-200">Loading delicious content...</p>
            </div>
        `;
        document.body.appendChild(loader);
        
        setTimeout(() => {
            loader.remove();
        }, 1500);
    }
    
    // Add notification system
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 p-4 rounded-lg z-50 transform translate-x-full transition-transform duration-300 ${
            type === 'success' ? 'bg-green-600' : 'bg-red-600'
        }`;
        notification.innerHTML = `
            <div class="flex items-center gap-2">
                <i data-feather="${type === 'success' ? 'check-circle' : 'alert-circle'}"></i>
                <span class="text-white">${message}</span>
            </div>
        `;
        document.body.appendChild(notification);
        feather.replace();
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // Menu Data - Updated for Islamic Restaurant
    const menuItems = [
        {
            id: 1,
            name: "Hummus Deluxe",
            description: "Creamy chickpea dip with tahini, olive oil and pine nuts",
            price: 12,
            category: "starters",
            image: "https://static.photos/food/640x360/10"
        },
        {
            id: 2,
            name: "Lamb Kibbeh",
            description: "Traditional Lebanese bulgur and lamb croquettes with yogurt sauce",
            price: 16,
            category: "starters",
            image: "https://static.photos/food/640x360/11"
        },
        {
            id: 3,
            name: "Grilled Halal Salmon",
            description: "Fresh Atlantic salmon with herbs and lemon, served with rice pilaf",
            price: 28,
            category: "mains",
            image: "https://static.photos/food/640x360/12"
        },
        {
            id: 4,
            name: "Lamb Mansaf",
            description: "Traditional Jordanian lamb with jameed sauce and rice",
            price: 35,
            category: "mains",
            image: "https://static.photos/food/640x360/13"
        },
        {
            id: 5,
            name: "Chicken Biryani",
            description: "Aromatic basmati rice with spiced halal chicken and saffron",
            price: 24,
            category: "mains",
            image: "https://static.photos/food/640x360/14"
        },
        {
            id: 6,
            name: "Baklava Delight",
            description: "Layers of phyllo pastry with honey, nuts and rose water",
            price: 8,
            category: "desserts",
            image: "https://static.photos/food/640x360/15"
        },
        {
            id: 7,
            name: "Muhallabia",
            description: "Traditional milk pudding with rose water and pistachios",
            price: 7,
            category: "desserts",
            image: "https://static.photos/food/640x360/16"
        },
        {
            id: 8,
            name: "Fresh Mint Tea",
            description: "Traditional Moroccan mint tea served in authentic glasses",
            price: 5,
            category: "drinks",
            image: "https://static.photos/food/640x360/17"
        },
        {
            id: 9,
            name: "Arabic Coffee",
            description: "Traditional qahwa with cardamom and dates",
            price: 6,
            category: "drinks",
            image: "https://static.photos/food/640x360/18"
        }
    ];

    // Add to cart functionality
    function addToCart(itemId) {
        const item = menuItems.find(i => i.id === parseInt(itemId));
        if (item) {
            const existingItem = cart.find(i => i.id === item.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({...item, quantity: 1});
            }
            updateCartUI();
            showNotification(`${item.name} added to cart!`);
        }
    }
    
    // Update cart UI
    function updateCartUI() {
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const cartCount = document.getElementById('cart-count');
        const checkoutBtn = document.getElementById('checkout-btn');
        
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-amber-200 text-center">Your cart is empty</p>';
            cartTotal.textContent = '$0';
            cartCount.classList.add('hidden');
            checkoutBtn.disabled = true;
        } else {
            let total = 0;
            let itemCount = 0;
            
            cartItems.innerHTML = cart.map(item => {
                total += item.price * item.quantity;
                itemCount += item.quantity;
                return `
                    <div class="flex justify-between items-center mb-3 p-2 bg-amber-950 rounded">
                        <div class="flex-1">
                            <h4 class="text-amber-300 font-medium">${item.name}</h4>
                            <p class="text-amber-200 text-sm">$${item.price} x ${item.quantity}</p>
                        </div>
                        <div class="flex items-center gap-2">
                            <button class="cart-decrease text-amber-400 hover:text-amber-300" data-id="${item.id}">
                                <i data-feather="minus"></i>
                            </button>
                            <span class="text-amber-200">${item.quantity}</span>
                            <button class="cart-increase text-amber-400 hover:text-amber-300" data-id="${item.id}">
                                <i data-feather="plus"></i>
                            </button>
                        </div>
                    </div>
                `;
            }).join('');
            
            cartTotal.textContent = `$${total}`;
            cartCount.textContent = itemCount;
            cartCount.classList.remove('hidden');
            checkoutBtn.disabled = false;
            
            feather.replace();
            
            // Add event listeners for cart buttons
            document.querySelectorAll('.cart-increase').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const itemId = parseInt(e.currentTarget.dataset.id);
                    addToCart(itemId);
                });
            });
            
            document.querySelectorAll('.cart-decrease').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const itemId = parseInt(e.currentTarget.dataset.id);
                    removeFromCart(itemId);
                });
            });
        }
    }
    
    // Remove from cart
    function removeFromCart(itemId) {
        const itemIndex = cart.findIndex(i => i.id === itemId);
        if (itemIndex > -1) {
            if (cart[itemIndex].quantity > 1) {
                cart[itemIndex].quantity -= 1;
            } else {
                cart.splice(itemIndex, 1);
            }
            updateCartUI();
        }
    }
    
    // Toggle cart sidebar
    function toggleCart() {
        const cartSidebar = document.getElementById('cart-sidebar');
        const cartOverlay = document.getElementById('cart-overlay');
        
        if (cartSidebar.style.transform === 'translateX(0px)') {
            cartSidebar.style.transform = 'translateX(100%)';
            cartOverlay.classList.add('hidden');
        } else {
            cartSidebar.style.transform = 'translateX(0px)';
            cartOverlay.classList.remove('hidden');
        }
    }
    const signatureDishes = [
        {
            name: "Chef's Halal Tasting Menu",
            description: "A blessed culinary journey with 7 halal courses selected by our chef",
            price: 85,
            image: "https://static.photos/food/640x360/20"
        },
        {
            name: "Grilled Halal Prawns",
            description: "Fresh prawns with garlic butter and herbs, served with saffron rice",
            price: 42,
            image: "https://static.photos/food/640x360/21"
        },
        {
            name: "Lamb Ouzi",
            description: "Traditional slow-cooked lamb with spiced rice and almonds",
            price: 38,
            image: "https://static.photos/food/640x360/22"
        },
        {
            name: "Saffron Chicken Kabsa",
            description: "Aromatic basmati rice with tender halal chicken and Middle Eastern spices",
            price: 32,
            image: "https://static.photos/food/640x360/23"
        }
    ];

    // Testimonials
    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "Food Critic",
            text: "The tasting menu at Al-Barakah was one of the most memorable dining experiences of my career. Each course was perfectly balanced and beautifully presented.",
            rating: 5,
            image: "https://static.photos/people/200x200/1"
        },
        {
            name: "Michael Chen",
            role: "Regular Guest",
            text: "I've been coming here for years and the quality never disappoints. The service is impeccable and the wine list is exceptional.",
            rating: 5,
            image: "https://static.photos/people/200x200/2"
        },
        {
            name: "Emma Rodriguez",
            role: "First-time Visitor",
            text: "Celebrated our anniversary here and it was magical. The ambiance, the food, everything exceeded our expectations. Can't wait to return!",
            rating: 5,
            image: "https://static.photos/people/200x200/3"
        }
    ];

    // Load Signature Dishes Carousel
    function loadSignatureDishes() {
        const carouselTrack = document.getElementById('carousel-track');
        
        signatureDishes.forEach(dish => {
            const dishItem = document.createElement('div');
            dishItem.className = 'carousel-item bg-amber-950 rounded-lg overflow-hidden';
            dishItem.innerHTML = `
                <div class="h-64 overflow-hidden">
                    <img src="${dish.image}" alt="${dish.name}" class="w-full h-full object-cover">
                </div>
                <div class="p-4">
                    <h3 class="text-xl font-bold text-amber-300 mb-2">${dish.name}</h3>
                    <p class="text-amber-200 mb-4">${dish.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-amber-500 font-medium">$${dish.price}</span>
                        <button class="px-4 py-2 bg-amber-700 hover:bg-amber-600 rounded-full text-sm transition-colors">View Details</button>
                    </div>
                </div>
            `;
            carouselTrack.appendChild(dishItem);
        });
    }

    // Load Testimonials
    function loadTestimonials() {
        const testimonialTrack = document.getElementById('testimonial-track');
        
        testimonials.forEach(testimonial => {
            const stars = '⭐'.repeat(testimonial.rating);
            
            const testimonialItem = document.createElement('div');
            testimonialItem.className = 'testimonial-card bg-amber-950 rounded-lg p-6';
            testimonialItem.innerHTML = `
                <div class="flex items-center mb-4">
                    <img src="${testimonial.image}" alt="${testimonial.name}" class="w-12 h-12 rounded-full object-cover mr-4">
                    <div>
                        <h4 class="font-bold text-amber-300">${testimonial.name}</h4>
                        <p class="text-amber-400 text-sm">${testimonial.role}</p>
                    </div>
                </div>
                <p class="text-amber-100 mb-4">"${testimonial.text}"</p>
                <div class="text-amber-400">${stars}</div>
            `;
            testimonialTrack.appendChild(testimonialItem);
        });
    }

    // Initialize Carousel
    function initCarousel() {
        const track = document.getElementById('carousel-track');
        const items = document.querySelectorAll('.carousel-item');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        
        if (items.length === 0) return;
        
        const itemWidth = items[0].getBoundingClientRect().width;
let position = 0;
        const visibleItems = window.innerWidth < 768 ? 1 : (window.innerWidth < 1024 ? 2 : 3);
        const maxPosition = -(items.length - visibleItems) * (itemWidth + 20);
        
        function updateCarousel() {
            track.style.transform = `translateX(${position}px)`;
        }
        
        nextBtn.addEventListener('click', () => {
            if (position > maxPosition) {
                position -= itemWidth + 20;
                updateCarousel();
            }
        });
        
        prevBtn.addEventListener('click', () => {
            if (position < 0) {
                position += itemWidth + 20;
                updateCarousel();
            }
        });
        
        // Auto-advance every 5 seconds
        setInterval(() => {
            if (position <= maxPosition) {
                position = 0;
            } else {
                position -= itemWidth + 20;
            }
            updateCarousel();
        }, 5000);
    }

    // Initialize Testimonial Carousel
    function initTestimonialCarousel() {
        const track = document.getElementById('testimonial-track');
        const items = document.querySelectorAll('.testimonial-card');
        const prevBtn = document.getElementById('testimonial-prev');
        const nextBtn = document.getElementById('testimonial-next');
        let currentIndex = 0;
        
        function updateTestimonial() {
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        }
        
        nextBtn.addEventListener('click', () => {
            if (currentIndex < items.length - 1) {
                currentIndex++;
                updateTestimonial();
            }
        });
        
        prevBtn.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                updateTestimonial();
            }
        });
        
        // Auto-advance every 6 seconds
        setInterval(() => {
            if (currentIndex >= items.length - 1) {
                currentIndex = 0;
            } else {
                currentIndex++;
            }
            updateTestimonial();
        }, 6000);
    }

    // Menu Filter
    const menuFilters = document.querySelectorAll('.menu-filter');
    menuFilters.forEach(filter => {
        filter.addEventListener('click', () => {
            menuFilters.forEach(f => f.classList.replace('bg-amber-900', 'bg-black'));
            filter.classList.replace('bg-black', 'bg-amber-900');
            const category = filter.dataset.category;
            loadMenuItems(category);
        });
    });

    // Gallery Modal
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('image-modal');
    const modalImage = document.getElementById('modal-image');
    const closeModal = document.getElementById('close-modal');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            modalImage.src = imgSrc;
            modalImage.alt = item.querySelector('img').alt;
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            setTimeout(() => {
                modal.style.opacity = '1';
            }, 10);
        });
    });
    
    closeModal.addEventListener('click', () => {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 300);
    });
    // Form Validation
    const reservationForm = document.getElementById('reservation-form');
    const successMessage = document.getElementById('reservation-success');
    
    reservationForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        let isValid = true;
        const inputs = reservationForm.querySelectorAll('input, select, textarea');
        
        // Clear previous errors
        inputs.forEach(input => {
            input.classList.remove('error');
            const parent = input.parentNode;
            const existingError = parent.querySelector('.error-message');
            if (existingError) {
                parent.removeChild(existingError);
            }
        });

        // Validate each field
        inputs.forEach(input => {
            if (input.value.trim() === '') {
                input.classList.add('error');
                const errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.textContent = 'This field is required';
                input.parentNode.appendChild(errorMsg);
                errorMsg.style.display = 'block';
                isValid = false;
            }
            
            // Special validation for email
            if (input.id === 'email' && !input.value.includes('@')) {
                input.classList.add('error');
                const errorMsg = document.createElement('div');
                errorMsg.className = 'error-message';
                errorMsg.textContent = 'Please enter a valid email';
                input.parentNode.appendChild(errorMsg);
                errorMsg.style.display = 'block';
                isValid = false;
            }
        });
        
        if (isValid) {
            try {
                const formData = {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    date: document.getElementById('date').value,
                    time: document.getElementById('time').value,
                    guests: document.getElementById('guests').value,
                    specialRequests: document.getElementById('special').value
                };

                const response = await fetch('/api/reservations', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    reservationForm.reset();
                    reservationForm.style.display = 'none';
                    successMessage.classList.remove('hidden');
                    successMessage.classList.add('fade-in');
                    
                    // Reset form after 5 seconds
                    setTimeout(() => {
                        successMessage.classList.remove('fade-in');
                        successMessage.classList.add('hidden');
                        reservationForm.style.display = 'grid';
                    }, 5000);
                } else {
                    throw new Error('Failed to submit reservation');
                }
            } catch (error) {
                console.error('Error:', error);
                alert('There was an error submitting your reservation. Please try again.');
            }
        }
    });

    // Load Menu Items
    function loadMenuItems(category = 'all') {
        console.log('Loading menu items for category:', category);
        const menuContainer = document.getElementById('menu-items-container');
        if (!menuContainer) {
            console.error('Menu container not found');
            return;
        }
        
        menuContainer.innerHTML = '';
        const filteredItems = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);
        console.log('Filtered items:', filteredItems.length);
        
        filteredItems.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-card bg-black rounded-lg overflow-hidden fade-in';
            menuItem.innerHTML = `
                <div class="h-48 overflow-hidden">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>
                <div class="p-4">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-xl font-bold text-amber-300">${item.name}</h3>
                        <span class="text-amber-500 font-medium">$${item.price}</span>
                    </div>
                    <p class="text-amber-200 mb-4">${item.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-xs uppercase tracking-wider px-2 py-1 bg-amber-900 rounded-full">${item.category}</span>
                        <button class="add-to-cart px-3 py-1 bg-amber-700 hover:bg-amber-600 rounded-full text-sm transition-colors" data-id="${item.id}">Add to Order</button>
                    </div>
                </div>
            `;
            menuContainer.appendChild(menuItem);
        });
        
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
        console.log('Menu items loaded successfully');
    }
    // Smooth Scrolling for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Initialize all components
    console.log('Initializing components...');
    showLoading();
    createCartUI();
    loadMenuItems();
    loadSignatureDishes();
    loadTestimonials();
    initCarousel();
    initTestimonialCarousel();
    console.log('All components initialized successfully');
    
    // Cart event listeners
    document.addEventListener('click', (e) => {
        if (e.target.closest('.add-to-cart')) {
            const itemId = e.target.closest('.add-to-cart').dataset.id;
            addToCart(itemId);
        }
        
        if (e.target.closest('#cart-toggle')) {
            toggleCart();
        }
        
        if (e.target.closest('#close-cart') || e.target.closest('#cart-overlay')) {
            toggleCart();
        }
        
        if (e.target.closest('#checkout-btn')) {
            showNotification('Redirecting to checkout...', 'success');
            // Here you would typically redirect to a checkout page
        }
    });
    
    // Add scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections for animations
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const cartSidebar = document.getElementById('cart-sidebar');
            if (cartSidebar.style.transform === 'translateX(0px)') {
                toggleCart();
            }
        }
    });
    
    // Add search functionality for menu
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search menu items...';
    searchInput.className = 'w-full max-w-md mx-auto mb-8 px-4 py-2 bg-black border border-amber-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600 text-amber-100';
    
    const menuSection = document.querySelector('#menu .max-w-6xl');
    const menuTitle = menuSection.querySelector('.text-center');
    menuTitle.appendChild(searchInput);
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredItems = menuItems.filter(item => 
            item.name.toLowerCase().includes(searchTerm) || 
            item.description.toLowerCase().includes(searchTerm)
        );
        displayFilteredItems(filteredItems);
    });
    
    function displayFilteredItems(items) {
        const menuContainer = document.getElementById('menu-items-container');
        menuContainer.innerHTML = '';
        
        items.forEach(item => {
            const menuItem = document.createElement('div');
            menuItem.className = 'menu-card bg-black rounded-lg overflow-hidden fade-in';
            menuItem.innerHTML = `
                <div class="h-48 overflow-hidden">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>
                <div class="p-4">
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="text-xl font-bold text-amber-300">${item.name}</h3>
                        <span class="text-amber-500 font-medium">$${item.price}</span>
                    </div>
                    <p class="text-amber-200 mb-4">${item.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-xs uppercase tracking-wider px-2 py-1 bg-amber-900 rounded-full">${item.category}</span>
                        <button class="add-to-cart px-3 py-1 bg-amber-700 hover:bg-amber-600 rounded-full text-sm transition-colors" data-id="${item.id}">Add to Order</button>
                    </div>
                </div>
            `;
            menuContainer.appendChild(menuItem);
        });
        
        feather.replace();
    }
});