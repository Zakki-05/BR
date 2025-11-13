// Menu Data
        const menuItems = [
            // 🧀 PIZZA
            {
                id: 41,
                name: "Veg Pizza",
                category: "Pizza (Veg)",
                price: "₹150",
                description: "Classic veg pizza with fresh toppings",
                image: "image/Veg Pizza.jpg"
            },
            {
                id: 2,
                name: "Corn Pizza",
                category: "PIZZA",
                price: "₹150",
                description: "Crispy base topped with sweet corn and cheese",
                image: "image/Corn Pizza.jpg"
            },
            {
                id: 14,
                name: "Paneer Pizza",
                category: "PIZZA",
                price: "₹180",
                description: "Paneer cubes, capsicum, and onion toppings",
                image: "image/Paneer Pizza.jpg"
            },
            {
                id: 52,
                name: "Chicken Pizza",
                category: "PIZZA",
                price: "₹200",
                description: "Loaded with spicy chicken and cheese",
                image: "image/Chicken Pizza.png"
            },
            {
                id: 12,
                name: "Crispy Chicken Pizza",
                category: "PIZZA",
                price: "₹200",
                description: "Crunchy chicken toppings with extra cheese",
                image: "image/Crispy Chicken Pizza.jpg"
            },
            {
                id: 57,
                name: "Barbeque Chicken Pizza",
                category: "PIZZA",
                price: "₹200",
                description: "Smoky BBQ chicken and veggies",
                image: "image/Barbeque Chicken Pizza.png"
            },

            // 🍔 BURGER
            {
                id: 33,
                name: "Veg Burger",
                category: "BURGER",
                price: "₹50",
                description: "Crispy veg patty with lettuce and mayo",
                image: "image/Veg Burger.jpg"
            },
            {
                id: 43,
                name: "Paneer Burger",
                category: "BURGER",
                price: "₹60",
                description: "Grilled paneer patty with cheese slice",
                image: "image/Paneer Burger.jpg"
            },
            {
                id: 3,
                name: "Special Paneer Burger",
                category: "BURGER",
                price: "₹80",
                description: "Loaded paneer burger with extra fillings",
                image: "image/Special Paneer Burger.jpg"
            },
            {
                id: 9,
                name: "Chicken Burger",
                category: "BURGER",
                price: "₹60",
                description: "Juicy chicken burger with lettuce and mayo",
                image: "image/Chicken Burger.png"
            },
            {
                id: 44,
                name: "Crispy Chicken Burger",
                category: "BURGER",
                price: "₹80",
                description: "Crispy chicken fillet and spicy sauce",
                image: "image/Crispy Chicken Burger.jpg"
            },

            // ☕ COLD COFFEE & FALOODA
            {
                id: 18,
                name: "Cold Coffee",
                category: "FALOODA",
                price: "₹80",
                description: "Chilled creamy coffee",
                image: "image/Cold Coffee.jpg"
            },
            {
                id: 40,
                name: "Kit Kat Coffee",
                category: "FALOODA",
                price: "₹80",
                description: "Cold coffee blended with KitKat chocolate",
                image: "image/Kit Kat Coffee.jpg"
            },
            {
                id: 19,
                name: "Cold Coffee with Ice Cream",
                category: "FALOODA",
                price: "₹70",
                description: "Cold coffee topped with ice cream",
                image: "image/Cold Coffee with Ice Cream.jpg"
            },
            {
                id: 46,
                name: "Regular Falooda",
                category: "FALOODA",
                price: "₹80",
                description: "Sweet layered falooda with rose syrup",
                image: "image/Regular Falooda.jpg"
            },
            {
                id: 15,
                name: "Fruit Falooda",
                category: "FALOODA",
                price: "₹100",
                description: "Falooda loaded with mixed fruits",
                image: "image/Fruit Falooda.jpg"
            },
            {
                id: 39,
                name: "Dry Fruit Falooda",
                category: "FALOODA",
                price: "₹130",
                description: "Rich falooda with dry fruits and nuts",
                image: "image/Dry Fruit Falooda.png"
            },

            // 🍨 ICE CREAMS
            {
                id: 6,
                name: "Vanilla Ice Cream",
                category: "Ice Cream",
                price: "₹60",
                description: "Classic vanilla scoop",
                image: "image/Vanilla Ice Cream.jpg"
            },
            {
                id: 55,
                name: "Mango Ice Cream",
                category: "Ice Cream",
                price: "₹60",
                description: "Mango flavored ice cream",
                image: "image/Mango Ice Cream.jpg"
            },
            {
                id: 37,
                name: "Strawberry Ice Cream",
                category: "Ice Cream",
                price: "₹60",
                description: "Refreshing strawberry ice cream",
                image: "image/Strawberry Ice Cream.jpg"
            },
            {
                id: 11,
                name: "Butter Scotch Ice Cream",
                category: "Ice Cream",
                price: "₹60",
                description: "Crunchy butterscotch bits",
                image: "image/Butter Scotch Ice Cream.png"
            },
            {
                id: 25,
                name: "Pista Ice Cream",
                category: "Ice Cream",
                price: "₹60",
                description: "Rich pistachio flavored ice cream",
                image: "image/Pista Ice Cream.jpg"
            },
            {
                id: 48,
                name: "Black Currant Ice Cream",
                category: "Ice Cream",
                price: "₹60",
                description: "Tangy black currant flavor",
                image: "image/Black Currant Ice Cream.png"
            },
            {
                id: 24,
                name: "Chocolate Ice Cream",
                category: "Ice Cream",
                price: "₹60",
                description: "Smooth chocolate scoop",
                image: "image/Chocolate Ice Cream.jpg"
            },

            // 🍧 SPECIAL ITEMS
            {
                id: 35,
                name: "Hot Brownie with Cold Vanilla",
                category: "Special",
                price: "₹150",
                description: "Warm brownie topped with vanilla ice cream",
                image: "image/Hot Brownie with Cold Vanilla.jpg"
            },
            {
                id: 21,
                name: "Sizzling with Chocolate Vanilla",
                category: "Special",
                price: "₹150",
                description: "Hot sizzling chocolate dessert",
                image: "image/Sizzling with Chocolate Vanilla.jpg"
            },
            {
                id: 17,
                name: "Death by Chocolate",
                category: "Special",
                price: "₹120",
                description: "Rich chocolate layered dessert",
                image: "image/Death by Chocolate.jpg"
            },

            // 🍹 MOJITO
            {
                id: 26,
                name: "Ocean Blue Mojito",
                category: "Drinks",
                price: "₹60",
                description: "Refreshing blue mojito",
                image: "image/Ocean Blue Mojito.jpg"
            },
            {
                id: 49,
                name: "Green Apple Mojito",
                category: "Drinks",
                price: "₹60",
                description: "Apple-flavored mojito",
                image: "image/Green Apple Mojito.jpg"
            },
            {
                id: 59,
                name: "Watermelon Mojito",
                category: "Drinks",
                price: "₹60",
                description: "Watermelon-flavored mojito",
                image: "image/Watermelon Mojito.jpg"
            },
            {
                id: 7,
                name: "Blueberry Mojito",
                category: "Drinks",
                price: "₹50",
                description: "Berry-flavored mojito",
                image: "image/Blueberry Mojito.png"
            },
            {
                id: 22,
                name: "Lemon Mojito",
                category: "Drinks",
                price: "₹50",
                description: "Fresh lemon mojito",
                image: "image/Lemon Mojito.jpg"
            },

            // 🥤 MILKSHAKES
            {
                id: 51,
                name: "Apple Shake",
                category: "Milkshake",
                price: "₹60",
                description: "Refreshing apple milkshake",
                image: "image/Apple Shake.png"
            },
            {
                id: 16,
                name: "Rose Milk",
                category: "Milkshake",
                price: "₹60",
                description: "Sweet rose flavored milk",
                image: "image/Rose Milk.jpg "
            },
            {
                id: 42,
                name: "Chocolate Shake",
                category: "Milkshake",
                price: "₹70",
                description: "Creamy chocolate milkshake",
                image: "image/Chocolate Shake.jpg"
            },
            {
                id: 13,
                name: "Kit Kat Shake",
                category: "Milkshake",
                price: "₹80",
                description: "Chocolate shake with Kit Kat crunch",
                image: "image/Kit Kat Shake.jpg"
            },
            {
                id: 4,
                name: "Dry Fruit Shake",
                category: "Milkshake",
                price: "₹80",
                description: "Milkshake loaded with dry fruits",
                image: "image/Dry Fruit Shake.jpg"
            },
            {
                id: 28,
                name: "Pista Shake",
                category: "Milkshake",
                price: "₹70",
                description: "Pistachio flavored shake",
                image: "image/Pista Shake.jpg"
            },
            {
                id: 31,
                name: "Sappota Shake",
                category: "Milkshake",
                price: "₹70",
                description: "Chikoo flavored shake",
                image: "image/Sappota Shake.jpg"
            },
            {
                id: 30,
                name: "Dragon Fruit Shake",
                category: "Milkshake",
                price: "₹80",
                description: "Exotic dragon fruit blend",
                image: "image/Dragon Fruit Shake.jpg"
            },
            {
                id: 1,
                name: "Papaya Shake",
                category: "Milkshake",
                price: "₹60",
                description: "Healthy papaya shake",
                image: "image/Papaya Shake.jpg"
            },
            {
                id: 54,
                name: "Dates Shake",
                category: "Milkshake",
                price: "₹70",
                description: "Natural sweetness from dates",
                image: "image/Dates Shake.jpg"
            },
            {
                id: 23,
                name: "Pomegranate Shake",
                category: "Milkshake",
                price: "₹80",
                description: "Juicy pomegranate flavor",
                image: "image/Pomegranate Shake.jpg"
            },
            {
                id: 58,
                name: "Red Banana Shake",
                category: "Milkshake",
                price: "₹60",
                description: "Unique red banana flavor",
                image: "image/Red Banana Shake.jpg"
            },

            // 🍚 RICE
            {
                id: 34,
                name: "Chicken Rice",
                category: "Rice",
                price: "₹90",
                description: "Spicy chicken fried rice",
                image: "image/Chicken Rice.jpg"
            },
            {
                id: 29,
                name: "Paneer Rice",
                category: "Rice",
                price: "₹100",
                description: "Fried rice with paneer cubes",
                image: "image/Paneer Rice.jpg"
            },
            {
                id: 47,
                name: "Veg Rice",
                category: "Rice",
                price: "₹90",
                description: "Veg mixed fried rice",
                image: "image/Veg Rice.jpg"
            },
            {
                id: 10,
                name: "Corn Rice",
                category: "Rice",
                price: "₹100",
                description: "Fried rice with corn and spices",
                image: "image/Corn Rice.jpg"
            },
            {
                id: 50,
                name: "Mushroom Rice",
                category: "Rice",
                price: "₹100",
                description: "Mushroom fried rice with soy sauce",
                image: "image/Mushroom Rice.jpg"
            },

            // 🍜 NOODLES
            {
                id: 5,
                name: "Chicken Noodles",
                category: "Noodles",
                price: "₹90",
                description: "Spicy chicken noodles",
                image: "image/Chicken Noodles.png"
            },
            {
                id: 36,
                name: "Veg Noodles",
                category: "Noodles",
                price: "₹70",
                description: "Classic veg noodles",
                image: "image/Veg Noodles.jpg"
            },
            {
                id: 38,
                name: "Paneer Noodles",
                category: "Noodles",
                price: "₹100",
                description: "Paneer tossed with noodles",
                image: "image/Paneer Noodles.jpg"
            },
            {
                id: 8,
                name: "Corn Noodles",
                category: "Noodles",
                price: "₹90",
                description: "Noodles with corn and veggies",
                image: "image/Corn Noodles.jpg"
            },
            {
                id: 45,
                name: "Mushroom Noodles",
                category: "Noodles",
                price: "₹100",
                description: "Mushroom and garlic noodles",
                image: "image/Mushroom Noodles.jpg"
            },

            // 🍗 TANDOORI & ALFAHAM
            {
                id: 56,
                name: "Full Tandoori",
                category: "Tandoori&Alfaham",
                price: "₹400",
                description: "Full roasted tandoori chicken",
                image: "image/Full Tandoori.jpg"
            },
            {
                id: 27,
                name: "Half Tandoori",
                category: "Tandoori&Alfaham",
                price: "₹200",
                description: "Half tandoori portion",
                image: "image/Half Tandoori.jpg"
            },
            {
                id: 20,
                name: "Quarter Tandoori",
                category: "Tandoori&Alfaham",
                price: "₹110",
                description: "Single piece of tandoori chicken",
                image: "image/Quarter Tandoori.jpg"
            },
            {
                id: 32,
                name: "Alfaham Full",
                category: "Tandoori&Alfaham",
                price: "₹400",
                description: "Full grilled Alfaham chicken",
                image: "image/Alfaham Full.png"
            },
            {
                id: 60,
                name: "Alfaham Half",
                category: "Tandoori&Alfaham",
                price: "₹220",
                description: "Half grilled Alfaham",
                image: "image/Alfaham Half.png"
            },
            {
                id: 53,
                name: "Alfaham Quarter",
                category: "Tandoori&Alfaham",
                price: "₹110",
                description: "Quarter Alfaham serving",
                image: "image/Alfaham Quarter.png"
            }
        ];

        // Gallery Data
        const galleryItems = [
            "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1081&q=80",
            "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1065&q=80",
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
            "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
            "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80",
            "https://images.unsplash.com/photo-1546549032-9571cd6b27df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            "https://images.unsplash.com/photo-1484723091739-30a097e8f929?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=749&q=80",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80",
            "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1065&q=80",
            "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1106&q=80",
            "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
            "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
            "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1080&q=80",
            "https://images.unsplash.com/photo-1546549032-9571cd6b27df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            "https://images.unsplash.com/photo-1484980972926-edee96e0960d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
        ];

        // DOM Elements
        const header = document.getElementById('header');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileNav = document.getElementById('mobileNav');
        const mobileOverlay = document.getElementById('mobileOverlay');
        const menuGrid = document.querySelector('.menu-grid');
        const categoryBtns = document.querySelectorAll('.category-btn');
        const galleryGrid = document.querySelector('.gallery-grid');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxClose = document.getElementById('lightboxClose');
        const reservationForm = document.getElementById('reservationForm');
        const deliveryNotification = document.getElementById('deliveryNotification');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');

        // Initialize the website
        document.addEventListener('DOMContentLoaded', function () {
            // Generate menu items
            generateMenuItems('all');

            // For any menu item, use a placeholder
            image: "https://via.placeholder.com/300x300/333333/FFFFFF?text=Food+Image"
            // Generate gallery items
            generateGalleryItems();

            // Add scroll event listener for header
            window.addEventListener('scroll', handleScroll);

            // Add mobile menu toggle
            mobileMenuBtn.addEventListener('click', toggleMobileMenu);
            mobileOverlay.addEventListener('click', toggleMobileMenu);

            // Add category filter event listeners
            categoryBtns.forEach(btn => {
                btn.addEventListener('click', function () {
                    const category = this.getAttribute('data-category');
                    categoryBtns.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    generateMenuItems(category);
                });
            });

            // Add lightbox close event
            lightboxClose.addEventListener('click', closeLightbox);

            // Add form submission handler
            reservationForm.addEventListener('submit', handleReservation);

            // Add delivery notification click handler
            deliveryNotification.addEventListener('click', function () {
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            });

            // Add mobile nav link click handlers
            mobileNavLinks.forEach(link => {
                link.addEventListener('click', function () {
                    toggleMobileMenu();
                });
            });
        });

        // Generate menu items based on category
        function generateMenuItems(category) {
            menuGrid.innerHTML = '';

            const filteredItems = category === 'all'
                ? menuItems
                : menuItems.filter(item => item.category === category);

            filteredItems.forEach(item => {
                const menuItem = document.createElement('div');
                menuItem.className = 'menu-item';
                menuItem.innerHTML = `
                    <div class="menu-item-inner">
                        <div class="menu-item-front">
                            <img src="${item.image}" alt="${item.name}" class="menu-item-img">
                            <h3>${item.name}</h3>
                            <div class="menu-item-price">${item.price}</div>
                            <p class="menu-item-desc">${item.description}</p>
                        </div>
                        <div class="menu-item-back">
                            <h3>${item.name}</h3>
                            <div class="menu-item-price">${item.price}</div>
                            <p class="menu-item-desc">${item.description}</p>
                        </div>
                    </div>
                `;
                menuGrid.appendChild(menuItem);
            });
        }

        // Generate gallery items
        function generateGalleryItems() {
            galleryGrid.innerHTML = '';

            galleryItems.forEach(item => {
                const galleryItem = document.createElement('div');
                galleryItem.className = 'gallery-item';
                galleryItem.innerHTML = `<img src="${item}" alt="Restaurant Dish">`;
                galleryItem.addEventListener('click', () => openLightbox(item));
                galleryGrid.appendChild(galleryItem);
            });
        }

        // Handle scroll for header effect
        function handleScroll() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Toggle mobile menu
        function toggleMobileMenu() {
            mobileMenuBtn.classList.toggle('active');
            mobileNav.classList.toggle('active');
            mobileOverlay.classList.toggle('active');
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : 'auto';
        }

        // Open lightbox
        function openLightbox(imgSrc) {
            lightboxImg.src = imgSrc;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        // Close lightbox
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Handle reservation form submission
        function handleReservation(e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;

            // Simple validation
            if (!name || !email || !date || !time || !guests || !phone) {
                alert('Please fill in all required fields.');
                return;
            }

            // In a real application, you would send this data to a server
            // For this demo, we'll just show a success message
            alert(`Thank you, ${name}! Your reservation for ${guests} guests on ${date} at ${time} has been received. We will contact you at ${email} or ${phone} to confirm.`);

            // Reset form
            reservationForm.reset();
        }