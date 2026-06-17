const categories = [
    { id: 1, name: "Electronics", image: "https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Fashion", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "Home & Living", image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=400&q=80" },
    { id: 4, name: "Books", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80" }
];

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 99.99,
        originalPrice: 129.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
        description: "Premium noise-canceling wireless headphones with 30-hour battery life and crystal clear sound quality."
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        category: "Electronics",
        price: 299.99,
        originalPrice: 349.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
        description: "Advanced health monitoring, GPS, and water-resistant smartwatch perfect for active lifestyles."
    },
    {
        id: 3,
        name: "Casual Denim Jacket",
        category: "Fashion",
        price: 59.99,
        originalPrice: 79.99,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=600&q=80",
        description: "Classic denim jacket with a modern fit, perfect for any casual occasion."
    },
    {
        id: 4,
        name: "Running Sneakers",
        category: "Fashion",
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        description: "Lightweight running shoes designed for speed and comfort with breathable mesh."
    },
    {
        id: 5,
        name: "Minimalist Desk Lamp",
        category: "Home & Living",
        price: 39.99,
        originalPrice: 0,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1507473888900-52e1ad145924?auto=format&fit=crop&w=600&q=80",
        description: "Sleek LED desk lamp with adjustable brightness and color temperature."
    },
    {
        id: 6,
        name: "Modern Coffee Table",
        category: "Home & Living",
        price: 149.99,
        originalPrice: 199.99,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=600&q=80",
        description: "Mid-century modern coffee table made from solid oak wood."
    },
     {
        id: 7,
        name: "Sci-Fi Novel",
        category: "Books",
        price: 14.99,
        originalPrice: 0,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80",
        description: "Bestselling science fiction novel that takes you on an intergalactic journey."
    },
    {
        id: 8,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 49.99,
        originalPrice: 69.99,
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80",
        description: "Portable bluetooth speaker with deep bass and waterproof design."
    }
];

// Verify if products are loaded correctly when imported
console.log("Data loaded: ", products.length, " products");
