// Product Data
const products = [
    {
        id: 1,
        name: 'Creamy Peanut Butter',
        size: '250g',
        price: 299,
        image: 'assets/images/creamy-peanut-butter.jpg',
        description: 'Pure, creamy peanut butter made from roasted peanuts. No added sugar or preservatives.',
        featured: true,
        status: 'available',
        rating: 4.8,
        reviews: 34,
        ingredients: ['Roasted Peanuts (100%)'],
        nutrition: {
            servingSize: '2 tbsp (32g)',
            calories: 190,
            fat: '16g',
            protein: '8g',
            carbs: '7g'
        },
        allergens: ['Peanuts']
    },
    {
        id: 2,
        name: 'Chocolate Peanut Butter',
        size: '250g',
        price: 349,
        image: 'assets/images/chocolate-peanut-butter.jpg',
        description: 'Rich chocolate blended with creamy peanut butter. A family favorite!',
        featured: true,
        status: 'available',
        rating: 4.9,
        reviews: 42,
        ingredients: ['Roasted Peanuts', 'Cocoa Powder', 'Natural Sweetener', 'Salt'],
        nutrition: {
            servingSize: '2 tbsp (32g)',
            calories: 185,
            fat: '14g',
            protein: '7g',
            carbs: '12g'
        },
        allergens: ['Peanuts', 'Cocoa']
    },
    {
        id: 3,
        name: 'Strawberry Jelly',
        size: '250g',
        price: 279,
        image: 'assets/images/strawberry-jelly.jpg',
        description: 'Fresh strawberry jelly made with natural strawberries. Perfect for breakfast!',
        featured: true,
        status: 'available',
        rating: 4.7,
        reviews: 28,
        ingredients: ['Fresh Strawberries (90%)', 'Natural Pectin', 'Sugar'],
        nutrition: {
            servingSize: '1 tbsp (15g)',
            calories: 55,
            fat: '0g',
            protein: '0g',
            carbs: '14g'
        },
        allergens: []
    },
    {
        id: 4,
        name: 'Reduced Sugar Strawberry Jelly',
        size: '250g',
        price: 299,
        image: 'assets/images/reduced-sugar-jelly.jpg',
        description: 'All the taste of our strawberry jelly with 50% less sugar. Health-conscious choice!',
        featured: true,
        status: 'available',
        rating: 4.6,
        reviews: 19,
        ingredients: ['Fresh Strawberries (90%)', 'Natural Pectin', 'Stevia', 'Sugar'],
        nutrition: {
            servingSize: '1 tbsp (15g)',
            calories: 25,
            fat: '0g',
            protein: '0g',
            carbs: '6g'
        },
        allergens: []
    },
    {
        id: 5,
        name: 'Mango Jelly',
        size: '250g',
        price: 299,
        image: 'assets/images/mango-jelly.jpg',
        description: 'Tropical mango jelly coming soon!',
        featured: false,
        status: 'coming-soon',
        rating: 0,
        reviews: 0,
        ingredients: [],
        allergens: []
    },
    {
        id: 6,
        name: 'Mixed Berry Jelly',
        size: '250g',
        price: 329,
        image: 'assets/images/mixed-berry-jelly.jpg',
        description: 'Blend of strawberry, blueberry, and raspberry. Coming soon!',
        featured: false,
        status: 'coming-soon',
        rating: 0,
        reviews: 0,
        ingredients: [],
        allergens: []
    }
];

// Display Featured Products on Home Page
function displayFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    const featuredProducts = products.filter(p => p.featured && p.status === 'available');
    
    container.innerHTML = featuredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/images/placeholder.jpg'">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">৳${product.price}</div>
                <div class="product-rating">★★★★★ (${product.reviews})</div>
                <p class="product-description">${product.description}</p>
                <div class="product-action">
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="view-details-btn" onclick="window.location.href='product-detail.html?id=${product.id}'">Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Display All Products on Shop Page
function displayAllProducts(filter = 'all') {
    const container = document.getElementById('all-products');
    if (!container) return;

    let filteredProducts = products;
    
    if (filter === 'available') {
        filteredProducts = products.filter(p => p.status === 'available');
    } else if (filter === 'coming-soon') {
        filteredProducts = products.filter(p => p.status === 'coming-soon');
    }

    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            ${product.status === 'coming-soon' ? '<div class="product-badge">Coming Soon</div>' : ''}
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/images/placeholder.jpg'">
                ${product.status === 'coming-soon' ? '<div style="position: absolute; inset: 0; background: rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2rem; font-weight: bold;">Coming Soon</div>' : ''}
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">৳${product.price}</div>
                ${product.status === 'available' ? `
                    <div class="product-rating">★★★★★ (${product.reviews})</div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-action">
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                        <button class="view-details-btn" onclick="window.location.href='product-detail.html?id=${product.id}'">Details</button>
                    </div>
                ` : `
                    <p class="product-description">${product.description}</p>
                `}
            </div>
        </div>
    `).join('');
}

// Get Product by ID
function getProductById(id) {
    return products.find(p => p.id === parseInt(id));
}

// Display Single Product Details
function displayProductDetail(id) {
    const product = getProductById(id);
    if (!product) {
        document.body.innerHTML = '<h1>Product not found</h1>';
        return;
    }

    const container = document.getElementById('product-detail');
    if (!container) return;

    container.innerHTML = `
        <div class="product-detail-grid">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='assets/images/placeholder.jpg'">
            </div>
            <div class="product-detail-info">
                <h1>${product.name}</h1>
                <div class="product-detail-price">৳${product.price}</div>
                <div class="product-detail-rating">★★★★★ (${product.reviews} reviews)</div>
                <p class="product-detail-description">${product.description}</p>
                
                <div class="product-detail-section">
                    <h3>Ingredients</h3>
                    <ul>
                        ${product.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                </div>

                <div class="product-detail-section">
                    <h3>Nutritional Information (per ${product.nutrition.servingSize})</h3>
                    <ul>
                        <li>Calories: ${product.nutrition.calories}</li>
                        <li>Fat: ${product.nutrition.fat}</li>
                        <li>Protein: ${product.nutrition.protein}</li>
                        <li>Carbohydrates: ${product.nutrition.carbs}</li>
                    </ul>
                </div>

                ${product.allergens.length > 0 ? `
                    <div class="product-detail-section">
                        <h3>Allergens</h3>
                        <p><strong>Contains:</strong> ${product.allergens.join(', ')}</p>
                    </div>
                ` : ''}

                <div class="product-detail-action">
                    <div class="quantity-selector">
                        <button onclick="decrementQuantity()">-</button>
                        <input type="number" id="quantity" value="1" min="1" max="10">
                        <button onclick="incrementQuantity()">+</button>
                    </div>
                    <button class="btn btn-primary" onclick="addToCart(${product.id}, parseInt(document.getElementById('quantity').value))">Add to Cart</button>
                </div>
            </div>
        </div>
    `;
}

function incrementQuantity() {
    const input = document.getElementById('quantity');
    if (input) input.value = Math.min(parseInt(input.value) + 1, 10);
}

function decrementQuantity() {
    const input = document.getElementById('quantity');
    if (input) input.value = Math.max(parseInt(input.value) - 1, 1);
}

// Initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', displayFeaturedProducts);
} else {
    displayFeaturedProducts();
}
