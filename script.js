document.addEventListener('DOMContentLoaded', () => {
    const products = [
        {
            name: 'Modern Grey Sofa',
            price: 'LSL 8,500.00',
            image: 'https://images.unsplash.com/photo-1540574163024-588462440456?auto=format&fit=crop&w=800&q=60'
        },
        {
            name: 'Stylish Yellow Armchair',
            price: 'LSL 4,200.00',
            image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&w=800&q=60'
        },
        {
            name: 'Round Coffee Table',
            price: 'LSL 2,800.00',
            image: 'https://images.unsplash.com/photo-1530203437225-28935c81c32b?auto=format&fit=crop&w=800&q=60'
        },
        {
            name: 'Comfortable Bed Set',
            price: 'LSL 9,000.00',
            image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=60'
        },
        {
            name: 'Wooden Dining Set',
            price: 'LSL 12,500.00',
            image: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=800&q=60'
        },
        {
            name: 'Oak Bookshelf',
            price: 'LSL 3,500.00',
            image: 'https://images.unsplash.com/photo-1594224457193-0a4aefca27a8?auto=format&fit=crop&w=800&q=60'
        }
    ];

    const productGrid = document.querySelector('.product-grid');
    const whatsappNumber = '26622701594'; // Lesotho country code is +266

    if (productGrid) {
        products.forEach(product => {
            const productElement = document.createElement('div');
            productElement.className = 'product-item';
            productElement.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">${product.price}</p>
                <a href="#" class="whatsapp-btn" data-product-name="${product.name}">Order on WhatsApp</a>
            `;
            productGrid.appendChild(productElement);
        });

        document.querySelectorAll('.whatsapp-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const productName = e.target.getAttribute('data-product-name');
                const message = encodeURIComponent(`Hello Prestige Furnitures, I am interested in ordering the ${productName}.`);
                const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
                window.open(whatsappUrl, '_blank');
            });
        });
    }
});
