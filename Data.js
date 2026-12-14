let categories = [
    { id: 1, name: "Electronics", slug: "electronics", description: "Gadgets, audio gear, and everyday tech" },
    { id: 2, name: "Footwear", slug: "footwear", description: "Running shoes, sneakers, and daily wear" },
    { id: 3, name: "Apparel", slug: "apparel", description: "T-shirts, jackets, and casual clothing" },
    { id: 4, name: "Home & Kitchen", slug: "home-kitchen", description: "Appliances and practical home essentials" },
    { id: 5, name: "Electronics", slug: "electronics", description: "Gadgets, audio gear, and everyday tech" },
    { id: 6, name: "Footwear", slug: "footwear", description: "Running shoes, sneakers, and daily wear" },
    { id: 7, name: "Apparel", slug: "apparel", description: "T-shirts, jackets, and casual clothing" },
    { id: 8, name: "Electronics", slug: "electronics", description: "Gadgets, audio gear, and everyday tech" },
    { id: 9, name: "Footwear", slug: "footwear", description: "Running shoes, sneakers, and daily wear" },
    { id: 10, name: "Apparel", slug: "apparel", description: "T-shirts, jackets, and casual clothing" },
];

let brands = [
    { id: 101, name: "VoltEdge", slug: "voltedge", country: "India" },
    { id: 102, name: "StrideCraft", slug: "stridecraft", country: "Vietnam" },
    { id: 103, name: "UrbanWeave", slug: "urbanweave", country: "India" },
    { id: 104, name: "BrewNest", slug: "brewnest", country: "Germany" }
];

let products = [
    {
        id: 1001,
        title: "VoltEdge Wireless ANC Headphones",
        slug: "voltedge-wireless-anc-headphones",
        categoryId: 1,
        brandId: 101,
        price: 3499,
        currency: "INR",
        stock: 28,
        rating: 4.5,
        inStock: true,
        tags: ["audio", "wireless", "anc"]
    },
    {
        id: 1002,
        title: "VoltEdge GaN 65W Fast Charger",
        slug: "voltedge-gan-65w-fast-charger",
        categoryId: 1,
        brandId: 101,
        price: 1799,
        currency: "INR",
        stock: 64,
        rating: 4.7,
        inStock: true,
        tags: ["charger", "usb-c", "travel"]
    },
    {
        id: 1003,
        title: "StrideCraft CloudPace Running Shoes",
        slug: "stridecraft-cloudpace-running-shoes",
        categoryId: 2,
        brandId: 102,
        price: 4299,
        currency: "INR",
        stock: 15,
        rating: 4.6,
        inStock: true,
        tags: ["running", "shoes", "cushion"]
    },
    {
        id: 1004,
        title: "StrideCraft Everyday Canvas Sneakers",
        slug: "stridecraft-everyday-canvas-sneakers",
        categoryId: 2,
        brandId: 102,
        price: 2199,
        currency: "INR",
        stock: 0,
        rating: 4.2,
        inStock: false,
        tags: ["sneakers", "casual", "streetwear"]
    },
    {
        id: 1005,
        title: "UrbanWeave Heavyweight Cotton Tee",
        slug: "urbanweave-heavyweight-cotton-tee",
        categoryId: 3,
        brandId: 103,
        price: 899,
        currency: "INR",
        stock: 90,
        rating: 4.4,
        inStock: true,
        tags: ["t-shirt", "cotton", "unisex"]
    },
    {
        id: 1006,
        title: "UrbanWeave All-Weather Windbreaker",
        slug: "urbanweave-all-weather-windbreaker",
        categoryId: 3,
        brandId: 103,
        price: 2599,
        currency: "INR",
        stock: 19,
        rating: 4.3,
        inStock: true,
        tags: ["jacket", "outerwear", "rain"]
    },
    {
        id: 1007,
        title: "BrewNest Electric Kettle 1.5L",
        slug: "brewnest-electric-kettle-1-5l",
        categoryId: 4,
        brandId: 104,
        price: 1599,
        currency: "INR",
        stock: 42,
        rating: 4.6,
        inStock: true,
        tags: ["kitchen", "kettle", "tea-coffee"]
    },
    {
        id: 1008,
        title: "BrewNest Precision Coffee Grinder",
        slug: "brewnest-precision-coffee-grinder",
        categoryId: 4,
        brandId: 104,
        price: 2999,
        currency: "INR",
        stock: 11,
        rating: 4.8,
        inStock: true,
        tags: ["coffee", "grinder", "kitchen"]
    }
];

module.exports = { categories, brands, products };