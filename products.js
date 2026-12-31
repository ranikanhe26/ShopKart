/* =====================================================
                       PRODUCT DATA
===================================================== */
// home madhil popular products 15//

const products = [

    {
        id: 1,
        name: "Women's Elegant Fashion Dress",
        category: "Western Dresses",
        price: 899,
        oldPrice: 1799,
        rating: 4.4,
        reviews: 1250,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80",
        description: "Elegant western dress made with premium quality fabric. Perfect for parties, casual outings and special occasions."
    },

    {
        id: 2,
        name: "Designer Silk Saree For Women",
        category: "Sarees",
        price: 799,
        oldPrice: 1599,
        rating: 4.5,
        reviews: 2380,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=700&q=80",
        description: "Beautiful designer saree with elegant traditional styling. Perfect for festivals and celebrations."
    },

    {
        id: 3,
        name: "Premium Classic Wrist Watch",
        category: "Watches",
        price: 1499,
        oldPrice: 2999,
        rating: 4.3,
        reviews: 890,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=80",
        description: "Premium classic watch with stylish design suitable for both office and casual wear."
    },

    {
        id: 4,
        name: "Men's Regular Fit Blue Jeans",
        category: "Jeans",
        price: 999,
        oldPrice: 1999,
        rating: 4.2,
        reviews: 1650,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=700&q=80",
        description: "Comfortable regular fit jeans made for everyday use."
    },

    {
        id: 5,
        name: "Women's Comfortable Sandals",
        category: "Sandals",
        price: 699,
        oldPrice: 1399,
        rating: 4.1,
        reviews: 720,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80",
        description: "Comfortable and stylish sandals for everyday use."
    },

    {
        id: 6,
        name: "Women's Casual Summer Dress",
        category: "Clothes",
        price: 649,
        oldPrice: 1299,
        rating: 4.3,
        reviews: 970,
        image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=700&q=80",
        description: "Comfortable summer dress with modern styling."
    },

    {
        id: 7,
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        price: 1299,
        oldPrice: 2499,
        rating: 4.4,
        reviews: 3240,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
        description: "Wireless headphones with powerful sound and comfortable design."
    },

    {
        id: 8,
        name: "Smartphone With Premium Camera",
        category: "Electronics",
        price: 18999,
        oldPrice: 22999,
        rating: 4.5,
        reviews: 5240,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
        description: "Modern smartphone with powerful performance and premium camera."
    },

    {
        id: 9,
        name: "Luxury Beauty Makeup Kit",
        category: "Beauty",
        price: 999,
        oldPrice: 1899,
        rating: 4.2,
        reviews: 1430,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
        description: "Complete beauty makeup kit for everyday and party looks."
    },

    {
        id: 10,
        name: "Modern Wooden Study Table",
        category: "Furniture",
        price: 4999,
        oldPrice: 7999,
        rating: 4.4,
        reviews: 430,
        image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=700&q=80",
        description: "Modern wooden study table with a clean and practical design."
    },

    {
        id: 11,
        name: "Traditional Festive Saree",
        category: "Sarees",
        price: 1199,
        oldPrice: 2299,
        rating: 4.6,
        reviews: 2120,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhDUHQExCAGWcWaw_BD4LjeZQV9MFVy6RdxK1I2pu_WA&s=10",
        description: "Traditional festive saree perfect for weddings and celebrations."
    },

    {
        id: 12,
        name: "Stylish Women's Party Dress",
        category: "Western Dresses",
        price: 1299,
        oldPrice: 2499,
        rating: 4.5,
        reviews: 1320,
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80",
        description: "Stylish party dress designed for special occasions."
    },

    {
        id: 13,
        name: "Men's Premium Black Jeans",
        category: "Jeans",
        price: 1099,
        oldPrice: 2199,
        rating: 4.3,
        reviews: 1180,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
        description: "Premium black jeans with modern slim fit styling."
    },

    {
        id: 14,
        name: "Classic Men's Leather Watch",
        category: "Watches",
        price: 1799,
        oldPrice: 3499,
        rating: 4.4,
        reviews: 780,
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=80",
        description: "Classic leather strap watch with premium elegant design."
    },

    {
        id: 15,
        name: "Women's Premium Flat Sandals",
        category: "Sandals",
        price: 749,
        oldPrice: 1499,
        rating: 4.2,
        reviews: 630,
        image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?auto=format&fit=crop&w=700&q=80",
        description: "Premium flat sandals designed for comfort and style."
    }

];




//  BEAUTY MADHIL PRODUCTS  beauty //



/* =====================================================
                    PRODUCT DATA
===================================================== */

const beautyProducts = [

    {
        id: 6001,
        name: "Refreshing Face Wash",
        category: "Skincare",
        price: 299,
        oldPrice: 499,
        rating: 4.5,
        reviews: 620,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWmSVx1ajWv0CxHh-yJyFAqyOJmTzuVnxE-d8-Gsobrg&s=10"
    },

    {
        id: 6002,
        name: "Hydrating Moisturizing Cream",
        category: "Skincare",
        price: 449,
        oldPrice: 799,
        rating: 4.6,
        reviews: 540,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0mJ5IBf9kVSsiGPkBA9-ZnQ5dcSH0ZmMGCr6XbhKXGw&s=10"
    },

    {
        id: 6003,
        name: "Daily Sunscreen SPF 50",
        category: "Skincare",
        price: 399,
        oldPrice: 699,
        rating: 4.7,
        reviews: 810,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYUu0vbGfLK7nXJRXstLL7JTaJjDj1MOfGOv4v6kXCgA&s"
    },

    {
        id: 6004,
        name: "Vitamin C Face Serum",
        category: "Skincare",
        price: 599,
        oldPrice: 999,
        rating: 4.6,
        reviews: 730,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVEp1Wi7xlmV4F9ux0Z49Y4hTvsvLBBJN9cZ_bbmfycQ&s=10"
    },

    {
        id: 6005,
        name: "Matte Finish Lipstick",
        category: "Makeup",
        price: 349,
        oldPrice: 599,
        rating: 4.5,
        reviews: 680,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQfyMXtdQ3HvjpWxKYYaqERvV2kFaZDKX7TzX1dEM-Aw&s=10"
    },

    {
        id: 6006,
        name: "Waterproof Kajal",
        category: "Makeup",
        price: 199,
        oldPrice: 349,
        rating: 4.4,
        reviews: 490,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHymog8yXmTSIVi5OVV9ewn5Z2ZbtxgUw_dOGteQ5Ggw&s"
    },

    {
        id: 6007,
        name: "Long Lasting Eyeliner",
        category: "Makeup",
        price: 249,
        oldPrice: 449,
        rating: 4.5,
        reviews: 430,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_d1EJhFptskalq6IX7eShwebroedPlf0_e7IkLvGV0w&s=10"
    },

    {
        id: 6008,
        name: "Full Coverage Foundation",
        category: "Makeup",
        price: 549,
        oldPrice: 899,
        rating: 4.6,
        reviews: 570,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpJiRzn26r5R3sKNylEEboGLLJich7IF6EYLajaEHksQ&s=10"
    },

    {
        id: 6009,
        name: "Compact Face Powder",
        category: "Makeup",
        price: 299,
        oldPrice: 499,
        rating: 4.3,
        reviews: 380,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIVps-scW8D6LR6PLOPP3HFGxiaolXTWNOFgCukJXdTA&s=10"
    },

    {
        id: 6010,
        name: "Complete Makeup Kit",
        category: "Makeup",
        price: 899,
        oldPrice: 1499,
        rating: 4.7,
        reviews: 920,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5g3ffU_QDsDbXKXLeRnltZLI5oBLF6nqHrsvq2BkQ9A&s"
    },

    {
        id: 6011,
        name: "Glow Face Mask",
        category: "Skincare",
        price: 249,
        oldPrice: 399,
        rating: 4.4,
        reviews: 350,
        image: "https://m.media-amazon.com/images/I/616v5ZsmI+L._AC_UF894,1000_QL80_.jpg"
    },

    {
        id: 6012,
        name: "Nourishing Body Lotion",
        category: "Body Care",
        price: 349,
        oldPrice: 599,
        rating: 4.5,
        reviews: 510,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS00maBJs4x4a-EqxkffWGXsvRcTMrJO3V3aPcLiRp-AQ&s=10"
    },

    {
        id: 6013,
        name: "Smooth & Shine Shampoo",
        category: "Hair Care",
        price: 299,
        oldPrice: 499,
        rating: 4.4,
        reviews: 670,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTro9PeKatwOiYr1Sa1oYEO4GU3k8kzKMxPHgpj8idMmA&s=10"
    },

    {
        id: 6014,
        name: "Silky Hair Conditioner",
        category: "Hair Care",
        price: 329,
        oldPrice: 549,
        rating: 4.5,
        reviews: 430,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLYIfcSbL7CSiarS3WF-fPWZKtlgOq4Fl8aYWUz3BmBg&s=10"
    },

    {
        id: 6015,
        name: "Premium Hair Serum",
        category: "Hair Care",
        price: 399,
        oldPrice: 699,
        rating: 4.6,
        reviews: 590,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEGTTn1Ihhd5-YG89pU89rRjkFqa0Cdv2zImV_sbXJEQ&s=10"
    },

    {
        id: 6016,
        name: "Natural Hair Oil",
        category: "Hair Care",
        price: 279,
        oldPrice: 449,
        rating: 4.4,
        reviews: 460,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIKuKaVk6r7Bo72a_D7udZpCLgFoxYGwR7fRj5xbGJqQ&s=10"
    },

    {
        id: 6017,
        name: "Elegant Floral Perfume",
        category: "Fragrance",
        price: 699,
        oldPrice: 1199,
        rating: 4.6,
        reviews: 710,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoQ_L2Df887zL1v3BMy9UieZQaobcbT-zr1R2FJDP_ZQ&s=10"
    },

    {
        id: 6018,
        name: "Beautiful Nail Polish Set",
        category: "Makeup",
        price: 399,
        oldPrice: 699,
        rating: 4.5,
        reviews: 320,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3jRJUiz9AkAqvCcXSWxIw6i1QXIJOmmLaYb3nBqFEvg&s=10"
    },

    {
        id: 6019,
        name: "Professional Makeup Brush Set",
        category: "Beauty Tools",
        price: 499,
        oldPrice: 899,
        rating: 4.7,
        reviews: 640,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80"
    },

    {
        id: 6020,
        name: "Complete Beauty Accessories Kit",
        category: "Beauty Tools",
        price: 449,
        oldPrice: 799,
        rating: 4.4,
        reviews: 290,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIn1ITnqsoEkG8GqRLyv2SpNd732cXJ7Fs45exkd7jTg&s"
    }

];









/* =====================================================
                    NEW ARRIVAL PRODUCTS
===================================================== */

const collectionProducts = [

    {
        id:12001,
        name:"Premium Linen Oversized Shirt",
        category:"New Fashion",
        price:899,
        oldPrice:1799,
        rating:4.6,
        reviews:320,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSO5CH1OJEOxCZPzZl1tSMg5Y6YqTANeIQN34mXh3-a9A&s=10"
    },

    {
        id:12002,
        name:"Floral Midi Summer Dress",
        category:"Women's Fashion",
        price:949,
        oldPrice:1899,
        rating:4.5,
        reviews:410,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIuEsuMP1IF3Ki7uaQkFsWm6NmCcBVxURaY0kDZsCVdQ&s"
    },

    {
        id:12003,
        name:"Modern Pearl Jewellery Collection",
        category:"Jewellery",
        price:699,
        oldPrice:1399,
        rating:4.7,
        reviews:280,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAVgsQUnA3Loh5kEsdhAl77g0DSvDYf3nVFxeRhxO9PA&s=10"
    },

    {
        id:12004,
        name:"Minimalist Ladies Shoulder Bag",
        category:"New Accessories",
        price:849,
        oldPrice:1699,
        rating:4.5,
        reviews:360,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRE2Y4J43CqkETY-nzcJ2VzeUlQNOlWR7CWLlevOO-zg&s=10"
    },

    {
        id:12005,
        name:"Classic White Platform Sneakers",
        category:"New Footwear",
        price:1099,
        oldPrice:2199,
        rating:4.6,
        reviews:530,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSulW7oVnNfMVeit5i6RIy4LHeF8HBdFL24sd1N1UHINg&s=10"
    },

    {
        id:12006,
        name:"Elegant Minimalist Watch",
        category:"New Watch",
        price:899,
        oldPrice:1799,
        rating:4.5,
        reviews:390,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBuBrTideqhL_G8YB0JXuP1kF5gNx_MlRh_Z8CUP77gA&s=10"
    },

    {
        id:12007,
        name:"Men's Premium Polo Shirt",
        category:"Men Fashion",
        price:699,
        oldPrice:1399,
        rating:4.4,
        reviews:440,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvS0l6sBDfqBL7Nb8X1DyogD8YC88yKFWb9UFtlrO29g&s=10"
    },

    {
        id:12008,
        name:"Men's Casual Linen Trousers",
        category:"Men Fashion",
        price:899,
        oldPrice:1799,
        rating:4.5,
        reviews:310,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-NnP13dxCK5kHlVTqyfM_jsGOhzFq5LhxFqMoJGcFxw&s=10"
    },

    {
        id:12009,
        name:"Premium Leather Loafers",
        category:"Men Footwear",
        price:1299,
        oldPrice:2599,
        rating:4.7,
        reviews:580,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS22SjWPBw1JcUJJZWhm0RzuLO4YD7Z1XxNxVN9Ts_s5Q&s=10"
    },

    {
        id:12010,
        name:"Men's Sport Chronograph Watch",
        category:"Men Watch",
        price:1199,
        oldPrice:2399,
        rating:4.6,
        reviews:470,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxSgLLpWS-dofyiFUN6mixCW0R5wKSUrTicEV2wwY1Pw&s=10"
    },

    {
        id:12011,
        name:"Oversized Women's Casual Top",
        category:"Women's Fashion",
        price:549,
        oldPrice:1099,
        rating:4.3,
        reviews:260,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg51oqgDD1hWJPhXXx_LPl_6N3pHpTTvt9YT_wEdKNrg&s=10"
    },

    {
        id:12012,
        name:"High Waist Cargo Pants",
        category:"New Fashion",
        price:799,
        oldPrice:1599,
        rating:4.4,
        reviews:330,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgsKckAp5clRPuEbu2LuuQkryh8X5Jbbp43Lbcsqqvjg&s=10"
    },

    {
        id:12013,
        name:"Premium Baseball Cap",
        category:"Accessories",
        price:299,
        oldPrice:599,
        rating:4.3,
        reviews:220,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGkNohrnHz9nkvfEI6sOyTtBJeoqp6PXL8DCmsG7-Fhw&s"
    },

    {
        id:12014,
        name:"Modern Crossbody Sling Bag",
        category:"Bags",
        price:599,
        oldPrice:1199,
        rating:4.5,
        reviews:370,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTozME9GcCaYL39ZUR5351bTc1USgP3zICArR1iQjeNrA&s"
    },

    {
        id:12015,
        name:"Premium Aviator Sunglasses",
        category:"Accessories",
        price:499,
        oldPrice:999,
        rating:4.4,
        reviews:450,
        image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    },

    {
        id:12016,
        name:"Modern Home Decorative Vase",
        category:"Home Decor",
        price:449,
        oldPrice:899,
        rating:4.5,
        reviews:190,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLrW8C6YcXT5V4L5j0ZcyqPYyNAQJWwl8FJITcTs1DPA&s=10"
    },

    {
        id:12017,
        name:"Boho Style Decorative Cushion",
        category:"Home Decor",
        price:399,
        oldPrice:799,
        rating:4.3,
        reviews:240,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3y00d90H_tsqxlgkf0CKEBKK_1P6g9Xs-NgpEza0JGw&s=10"
    },

    {
        id:12018,
        name:"Modern Ceramic Dinner Set",
        category:"Kitchen",
        price:999,
        oldPrice:1999,
        rating:4.6,
        reviews:310,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnbM9wOT7UR9Co8Q38b2MIVqZiprUwP08GIocx9mQPPQ&s=10"
    },

    {
        id:12019,
        name:"New Stainless Steel Cookware Set",
        category:"Kitchen",
        price:1499,
        oldPrice:2999,
        rating:4.7,
        reviews:420,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzk8LU2DHbTO95DnNEbwaI-Ua-XYtEAK9Em3EdbaMp0Q&s=10"
    },

    {
        id:12020,
        name:"Smart Touch LED Desk Lamp",
        category:"Home",
        price:699,
        oldPrice:1399,
        rating:4.5,
        reviews:360,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZZ02lVxMGN219z8s8D7QSbnE0JhcAs5MlTvhV1LncgQ&s=10"
    },

    {
        id:12021,
        name:"Premium Travel Organizer Set",
        category:"Travel",
        price:549,
        oldPrice:1099,
        rating:4.4,
        reviews:270,
        image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    },

    {
        id:12022,
        name:"New Arrival Travel Suitcase",
        category:"Travel",
        price:1999,
        oldPrice:3999,
        rating:4.6,
        reviews:340,
        image:"https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=600&q=80"
    },

    {
        id:12023,
        name:"Premium Cotton Home Bedsheet",
        category:"Home",
        price:799,
        oldPrice:1599,
        rating:4.5,
        reviews:390,
        image:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80"
    },

    {
        id:12024,
        name:"Luxury Scented Candle Set",
        category:"Home Decor",
        price:499,
        oldPrice:999,
        rating:4.6,
        reviews:280,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiHfeCH5Nisg2NwRZkGxcffF0ZH4CALWZAYudowbHNqQ&s=10"
    },

    {
        id:12025,
        name:"New Beauty Care Gift Set",
        category:"Beauty",
        price:899,
        oldPrice:1799,
        rating:4.5,
        reviews:430,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS89yaGdTQBR31DR-3DK4JFDFIIn-Sj58h3ZQHfwJFkcA&s=10"
    },

    {
        id:12026,
        name:"Natural Skincare Collection",
        category:"Beauty",
        price:749,
        oldPrice:1499,
        rating:4.4,
        reviews:350,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQbxxspZ5R4FT9zo6qd9q6Vbw6YiIO_66EZEC_eZ3JRw&s=10"
    },

    {
        id:12027,
        name:"Premium Unisex Hoodie",
        category:"New Fashion",
        price:999,
        oldPrice:1999,
        rating:4.6,
        reviews:510,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGwa0le47au5O9agdxtIiEJDKUTuJ27EzEQf1z13lQdg&s=10"
    },

    {
        id:12028,
        name:"Classic Denim Jacket",
        category:"New Fashion",
        price:1099,
        oldPrice:2199,
        rating:4.5,
        reviews:470,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFAbUdm9i-VEmb_Jeu_1KazkQwnCz_UhWgsk8vH7X0iw&s=10"
    },

    {
        id:12029,
        name:"New Arrival Sports Sneakers",
        category:"Footwear",
        price:1199,
        oldPrice:2399,
        rating:4.6,
        reviews:620,
        image:"https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80"
    },

    {
        id:12030,
        name:"Elegant Women's New Arrival Sandals",
        category:"Women's Footwear",
        price:699,
        oldPrice:1399,
        rating:4.4,
        reviews:380,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyxO9PnbkSO-1mDFeZziMyIR4odQQRa7qDTVvKL7cQDA&s=10"
    }

];










/* =====================================================
                    DRY FRUITS PRODUCTS
===================================================== */

const dryFruitsProducts = [

    {
        id:10001,
        name:"Almonds (Badam)",
        price:499,
        oldPrice:699,
        rating:4.7,
        image:"https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=700&q=80",
        description:"Premium quality almonds with a naturally rich taste and crunchy texture. Perfect for daily snacking, breakfast and healthy recipes."
    },

    {
        id:10002,
        name:"Cashew Nuts (Kaju)",
        price:599,
        oldPrice:799,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw0f8iXNsuelGCplJDngDBKAfG4T4twwihTPOCwP7yhA&s",
        description:"Crunchy premium cashew nuts with a rich and creamy taste. Ideal for snacking, desserts, sweets and festive preparations."
    },

    {
        id:10003,
        name:"Pistachios (Pista)",
        price:649,
        oldPrice:849,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxHchpKhoJuK4Cc8EvHIYHXChFakXxk4VzeZbPw383Sg&s",
        description:"Premium pistachios with a delicious nutty flavour and crunchy texture. Great for snacking and adding to desserts and recipes."
    },

    {
        id:10004,
        name:"Walnuts (Akhrot)",
        price:549,
        oldPrice:749,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnS6hON65kPPXVhjvc0rT1U9rleAVGuBJS3Fht9FfMMQ&s",
        description:"Fresh and crunchy walnut kernels with a naturally rich flavour. Suitable for breakfast, baking, salads and everyday healthy snacking."
    },

    {
        id:10005,
        name:"Raisins (Kishmish)",
        price:299,
        oldPrice:399,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgam9tHL1-q6eKDyAW-QeBNCLG2wbOw1eoS3D7ZH4Ulw&s=10",
        description:"Sweet and naturally delicious raisins that are perfect for snacking, baking, desserts and adding to breakfast dishes."
    },

    {
        id:10006,
        name:"Dates (Khajur)",
        price:349,
        oldPrice:499,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSswi6Kz8lOjbEXc59_dqPyobwXzqncM-231Opj95JTkw&s=10",
        description:"Soft and naturally sweet dates with a delicious caramel-like flavour. Perfect as a quick snack or ingredient in desserts and smoothies."
    },

    {
        id:10007,
        name:"Anjeer (Dried Figs)",
        price:699,
        oldPrice:899,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQpYJ1OzTZ5ebWVayQO2rbmmTgJ_y2REgGspzwgvQQUA&s=10",
        description:"Premium dried figs with a naturally sweet flavour and soft chewy texture. Enjoy them as a snack or add them to breakfast and desserts."
    },

    {
        id:10008,
        name:"Dried Apricots",
        price:549,
        oldPrice:749,
        rating:4.4,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLnzohzkUuuNfLRjv9n6GgtWlg_HNUN356Aq9qXaaTwQ&s=10",
        description:"Sweet and chewy dried apricots with a fruity flavour. Excellent for snacking, baking, trail mixes and breakfast bowls."
    },

    {
        id:10009,
        name:"Dried Cranberries",
        price:449,
        oldPrice:599,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUHvw9SgyPYH1o28ucRkMXFTpSEzu8U9kus1wILZbi3g&s=10",
        description:"Delicious dried cranberries with a sweet and mildly tangy taste. Perfect for snacking, cereals, salads, desserts and baking."
    },

    {
        id:10010,
        name:"Pumpkin Seeds",
        price:299,
        oldPrice:399,
        rating:4.4,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYn8uhcor8BMWao5pSrm6YoZpJJUke4tAl7A420nIuZw&s",
        description:"Crunchy pumpkin seeds that make a convenient healthy snack. Great for breakfast bowls, salads, baking and everyday nutrition."
    },

    {
        id:10011,
        name:"Sunflower Seeds",
        price:249,
        oldPrice:349,
        rating:4.3,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRk_08wGPeuTR8vQ2FUTz8wRs1qnZibvzd2Qk0AdXi6Vg&s=10",
        description:"Crunchy sunflower seeds with a mild nutty taste. Ideal for snacking and adding to salads, cereals and homemade recipes."
    },

    {
        id:10012,
        name:"Chia Seeds",
        price:199,
        oldPrice:299,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUDpeb_f9ZctZBTSfBq-a_Cp9CKyxWJVZaip3nah1vQA&s=10",
        description:"Small nutritious chia seeds that are easy to add to smoothies, yogurt, oats and breakfast recipes for a healthy daily diet."
    },

    {
        id:10013,
        name:"Flax Seeds",
        price:179,
        oldPrice:249,
        rating:4.3,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRd7MV2MD2oMCBAPzZfJaOfwbnPAGI7lmYQ1j0rRwQbqQ&s=10",
        description:"Nutty-flavoured flax seeds suitable for smoothies, cereals, salads and homemade recipes. A simple addition to everyday meals."
    },

    {
        id:10014,
        name:"Mixed Dry Fruits",
        price:699,
        oldPrice:899,
        rating:4.7,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqlbD6WZ_9GLQA9xp0B9GBplUFtRMBHEYGDrXpAw-67Q&s=10",
        description:"Delicious mix of premium nuts and dried fruits combining different flavours and textures. Perfect for family snacking and festive occasions."
    },

    {
        id:10015,
        name:"Premium Dry Fruit Gift Box",
        price:999,
        oldPrice:1299,
        rating:4.8,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwCDXYFlo-8wPfvFChs3JLv8mguJvMDpins9sLZY9u5w&s=10",
        description:"Premium assorted dry fruit gift box featuring a beautiful selection of nuts and dried fruits. Ideal for festivals, celebrations and gifting."
    },

    {
        id:10016,
        name:"Almond & Cashew Mix",
        price:549,
        oldPrice:699,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRM7K-hjHHutDn6TiYWJGhXD5zfgelESoM8V_xCKf3VwQ&s",
        description:"Tasty combination of crunchy almonds and creamy cashews. A simple premium snack for home, office, travel and special occasions."
    },

    {
        id:10017,
        name:"Kaju Pista Mix",
        price:649,
        oldPrice:849,
        rating:4.7,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuQwb7WUBtsGA61HdrmC9N6INCR7EvGNZ14uI6JGLqHw&s",
        description:"Premium combination of cashews and pistachios with a rich nutty taste. Great for festive snacking, gifting and serving guests."
    },

    {
        id:10018,
        name:"Royal Dry Fruit Mix",
        price:799,
        oldPrice:999,
        rating:4.8,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ03TK3fkO_bs1zxyG3GcTG_8Hg1la2OWZEyXvD5fv9w&s",
        description:"Royal assortment of premium nuts and dried fruits selected for a rich combination of taste and texture. Perfect for celebrations and gifting."
    },

    {
        id:10019,
        name:"Healthy Seed Mix",
        price:299,
        oldPrice:399,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuaHRj-ZQ58rJbwhLaWG-7hIJ9Ql7vvWIyGJbPU5DpsOP0PnjyiTR5wjg&s=10",
        description:"Nutritious blend of different seeds with a crunchy texture. Easy to add to salads, smoothies, cereals and healthy snack bowls."
    },

    {
        id:10020,
        name:"Dry Fruit & Berry Mix",
        price:599,
        oldPrice:799,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZupkZpLw1NvbF14eMHcWVC7e8Es95h02IW8m5eqFiHg&s",
        description:"Tasty combination of premium dry fruits and sweet dried berries. Perfect for travel, office snacking, breakfast bowls and festive treats."
    }

];









        /* =====================================================
                               ELECTRONICS PRODUCTS
        ===================================================== */

        const electronicsProducts = [

            {
                id: 7001,
                name: "Smartphone 5G",
                price: 18999,
                oldPrice: 22999,
                rating: 4.5,
                reviews: 245,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPRMPQaENt-kO9rRHvWodsKz6RS5rIUVgEPMDZTnyZgw&s=10",
                description: "5G smartphone with a bright AMOLED display, high-resolution camera, fast processor and long-lasting battery for smooth everyday performance."
            },

            {
                id: 7002,
                name: "Budget Android Smartphone",
                price: 10999,
                oldPrice: 13999,
                rating: 4.2,
                reviews: 186,
                image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80",
                description: "Affordable Android smartphone featuring a large display, reliable battery, dual cameras and enough performance for calls, social media and entertainment."
            },
           {
                id: 7003,
                name: "Premium Tablet",
                price: 24999,
                oldPrice: 29999,
                rating: 4.6,
                reviews: 132,
                image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
                description: "Premium tablet with a large display, smooth performance and excellent battery life."
            },

            {
                id: 7004,
                name: "Wireless Bluetooth Earbuds",
                price: 1499,
                oldPrice: 2499,
                rating: 4.4,
                reviews: 520,
                image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=80",
                description: "Compact wireless earbuds with clear sound, touch controls and a portable charging case."
            },

            {
                id: 7005,
                name: "Noise Cancelling Headphones",
                price: 3999,
                oldPrice: 5999,
                rating: 4.5,
                reviews: 318,
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
                description: "Comfortable over-ear headphones with immersive sound and noise reduction."
            },

            {
                id: 7006,
                name: "Smart Watch",
                price: 2999,
                oldPrice: 4999,
                rating: 4.3,
                reviews: 275,
                image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRsFYHfe2XEfA40JNWXr2nM9TcCf8duMV8OKvOj2GDuOhek_5HoR_YniS_9oWNZWi300dsTU6TzKCdgu2yUxvd8JoG1BqIDsgKGiYP3Nl-qdX8EF9T2FVCr8wJ_IbWtvtBNymyCp2U&usqp=CAc",
                description: "Stylish smart watch with fitness tracking, notifications and multiple useful features."
            },

            {
                id: 7007,
                name: "Fitness Smart Band",
                price: 1299,
                oldPrice: 1999,
                rating: 4.2,
                reviews: 210,
                image: "https://images.unsplash.com/photo-1557935728-e6d1eaabe558?auto=format&fit=crop&w=700&q=80",
                description: "Lightweight fitness band for activity tracking, steps, sleep and daily workouts."
            },

            {
                id: 7008,
                name: "Bluetooth Speaker",
                price: 1799,
                oldPrice: 2999,
                rating: 4.4,
                reviews: 355,
                image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80",
                description: "Portable Bluetooth speaker with powerful sound and convenient wireless connectivity."
            },

            {
                id: 7009,
                name: "Portable Power Bank",
                price: 1199,
                oldPrice: 1799,
                rating: 4.3,
                reviews: 425,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxi0Y8OLeO_mBu04-7kpAIjSlv9wdocbRpWiMr5pD50g&s=10",
                description: "Portable power bank with high capacity for charging smartphones and other devices."
            },

            {
                id: 7010,
                name: "Fast USB-C Charger",
                price: 899,
                oldPrice: 1499,
                rating: 4.5,
                reviews: 490,
                image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=700&q=80",
                description: "Fast USB-C charger suitable for smartphones, tablets and compatible electronic devices."
            },

            {
                id: 7011,
                name: "Wireless Keyboard & Mouse Combo",
                price: 1899,
                oldPrice: 2999,
                rating: 4.4,
                reviews: 176,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV8CVktSaGjV6B8DYBToHUY_MXB8-n66Cev4B1PTSJvg&s=10",
                description: "Wireless keyboard and mouse combination designed for comfortable everyday computing."
            },

            {
                id: 7012,
                name: "Full HD Webcam",
                price: 1599,
                oldPrice: 2499,
                rating: 4.2,
                reviews: 144,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYS5Dicax6c7BhO4PG10VJ_gvNEx-4fnf92d2uYiGreg&s=10",
                description: "Full HD webcam suitable for online meetings, classes, streaming and video calls."
            },

            {
                id: 7013,
                name: "Mechanical Gaming Keyboard",
                price: 3499,
                oldPrice: 4999,
                rating: 4.6,
                reviews: 228,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo46DMyqwxeZ8LLKZm2Ru9F-CqNtKjtjzWGIH5IFME3g&s=10",
                description: "Mechanical gaming keyboard with responsive keys and a comfortable gaming layout."
            },

            {
                id: 7014,
                name: "Wireless Gaming Mouse",
                price: 1999,
                oldPrice: 2999,
                rating: 4.5,
                reviews: 194,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwF3DLTwlHw1FmvaA5RWUEiL0_LKrFoEDPixG-lbGqwg&s=10",
                description: "Responsive wireless gaming mouse designed for smooth and accurate gameplay."
            },

            {
                id: 7015,
                name: "24-inch Full HD Monitor",
                price: 8999,
                oldPrice: 11999,
                rating: 4.4,
                reviews: 118,
                image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=700&q=80",
                description: "24-inch Full HD monitor suitable for work, study, entertainment and gaming."
            },

            {
                id: 7016,
                name: "Everyday Laptop",
                price: 42999,
                oldPrice: 49999,
                rating: 4.5,
                reviews: 165,
                image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=80",
                description: "Reliable laptop for work, study, browsing, entertainment and everyday productivity."
            },

            {
                id: 7017,
                name: "Smart LED TV",
                price: 28999,
                oldPrice: 35999,
                rating: 4.5,
                reviews: 204,
                image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",
                description: "Smart LED TV with a large screen, streaming support and modern entertainment features."
            },

            {
                id: 7018,
                name: "High Speed Wi-Fi Router",
                price: 2499,
                oldPrice: 3999,
                rating: 4.3,
                reviews: 187,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjO8H34dwAukkS-nzWGk70Gymn2q_NdiGPbjXzY3VbKg&s=10",
                description: "High-speed Wi-Fi router designed for stable home internet connectivity."
            },

            {
                id: 7019,
                name: "Portable SSD",
                price: 5499,
                oldPrice: 6999,
                rating: 4.6,
                reviews: 153,
                image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=700&q=80",
                description: "Compact portable SSD for fast file transfers, backups and everyday storage."
            },

            {
                id: 7020,
                name: "USB-C Multiport Hub",
                price: 1699,
                oldPrice: 2499,
                rating: 4.4,
                reviews: 131,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4Irl562elnD0TB-TqVXGjDfBmk_Qw6N1Ye93EPgL7Jg&s=10",
                description: "Useful USB-C hub with multiple ports for connecting accessories and external devices."
            }

        ];









         /* =====================================================
                        PRODUCT DATA
    ====================================================== */

    const electronicsb2Products = [

        {
            id: 14001,
            name: "Wireless Bluetooth Headphones",
            category: "Audio",
            price: 1499,
            oldPrice: 2999,
            rating: 4.5,
            reviews: 820,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtBRuTbhy9SjJMSpVQuY5N1f2wVCxOMrmnAPSKHUeIZA&s"
        },

        {
            id: 14002,
            name: "Smart Watch",
            category: "Wearables",
            price: 1999,
            oldPrice: 3999,
            rating: 4.6,
            reviews: 950,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-FZSlPPEWUrS9aHMJhKpKtr8AzIxELyR-37vp9d5sjA&s=10"
        },

        {
            id: 14003,
            name: "Wireless Earbuds",
            category: "Audio",
            price: 999,
            oldPrice: 1999,
            rating: 4.4,
            reviews: 670,
            image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=600&q=80"
        },

        {
            id:14004,
            name: "Portable Bluetooth Speaker",
            category: "Speakers",
            price: 1299,
            oldPrice: 2499,
            rating: 4.3,
            reviews: 520,
            image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80"
        },

        {
            id: 14005,
            name: "Latest Android Smartphone",
            category: "Mobiles",
            price: 14999,
            oldPrice: 19999,
            rating: 4.7,
            reviews: 1240,
            image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80"
        },

        {
            id: 14006,
            name: "Slim Performance Laptop",
            category: "Computers",
            price: 49999,
            oldPrice: 59999,
            rating: 4.6,
            reviews: 730,
            image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80"
        },

        {
            id: 14007,
            name: "Smart LED TV",
            category: "Television",
            price: 24999,
            oldPrice: 34999,
            rating: 4.5,
            reviews: 640,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMuW6RD3uRGb3lwR8OjAFBX9t5149u4OlhpjdIm2sI4A&s=10"
        },

        {
            id: 14008,
            name: "Fast Charging Power Bank",
            category: "Accessories",
            price: 899,
            oldPrice: 1599,
            rating: 4.3,
            reviews: 480,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS8UhgrI0StZCuRcrIXynMLCg-MPjgKFwvleRdE8i_TzA&s"
        },

        {
            id: 14009,
            name: "RGB Mechanical Keyboard",
            category: "Computer Accessories",
            price: 1799,
            oldPrice: 2999,
            rating: 4.4,
            reviews: 390,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9sa7KbbahYXQbckKACPPkf5sbpRcuZCiqJf0i5FyAlQ&s=10"
        },

        {
            id: 14010,
            name: "Ergonomic Wireless Mouse",
            category: "Computer Accessories",
            price: 699,
            oldPrice: 1299,
            rating: 4.2,
            reviews: 310,
            image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80"
        }

    ];





     /* =====================================================
                       FASHION PRODUCTS
    ===================================================== */

    const fashionProducts = [

        {
            id: 1001,
            name: "Designer Wedding Lehenga",
            category: "Lehenga",
            price: 14999,
            oldPrice: 19999,
            rating: 4.7,
            reviews: 850,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyRDlTsfq55TG1wmR2Yi9WHXu5IkjuO44jHDIUusq7tw&s=10"
        },

        {
            id: 1002,
            name: "Premium Designer Silk Saree",
            category: "Saree",
            price: 1299,
            oldPrice: 2599,
            rating: 4.6,
            reviews: 720,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2WTND_-KBHtY3XELX6BIykqymghi7Lndu3N2EkJvIrA&s=10"
        },

        {
            id: 1003,
            name: "Women's Elegant Party Dress",
            category: "Dresses",
            price: 999,
            oldPrice: 1799,
            rating: 4.4,
            reviews: 610,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMDX8DDNOvmJHNGByV-YAEC9ruq9u06NkZIZr_Dq7ifA&s=10"
        },

        {
            id: 1004,
            name: "Trendy Western Summer Dress",
            category: "Western Dress",
            price: 749,
            oldPrice: 1499,
            rating: 4.5,
            reviews: 540,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTX3N2fAf_XWTBH5IZWe3U0dMr46I6LR0GDtB6_DVuqQQ&s=10"
        },

        {
            id: 1005,
            name: "Stylish Women's Cotton Kurti",
            category: "Kurti",
            price: 599,
            oldPrice: 1199,
            rating: 4.3,
            reviews: 480,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSS6I30zGxgdMgv2o_m5MbLx0FhLf2FGLP07JJ0m0HBjw&s=10"
        },

        {
            id: 1006,
            name: "Women's Slim Fit Blue Jeans",
            category: "Jeans",
            price: 799,
            oldPrice: 1599,
            rating: 4.2,
            reviews: 390,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1v9kCkQ44nNgzV1RFoKP4sNisMKixs4-21qq3oCsF1w&s=10"
        },

        {
            id: 1007,
            name: "Women's Trendy Fashion Set",
            category: "Fashion Set",
            price: 999,
            oldPrice: 1999,
            rating: 4.6,
            reviews: 430,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_q_K7_wfljfop6MKLFznqA_lA4auyJShuIIHQMGzo2A&s"
        },

        {
            id: 1008,
            name: "Traditional Anarkali Dress",
            category: "Anarkali",
            price: 1199,
            oldPrice: 2399,
            rating: 4.7,
            reviews: 510,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtzv9WgkLlzxJJHYVQf2z5YQD3Zvfwv7SU4BOMg_rO-w&s=10"
        },

        {
            id: 1009,
            name: "Casual Women's Stylish Top",
            category: "Tops",
            price: 449,
            oldPrice: 899,
            rating: 4.2,
            reviews: 350,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5Cn_WuIPIyy9WND3rKa5-otaM4AzB0NOcCmfnV3EHLQ&s=10"
        },

        {
            id: 1010,
            name: "Premium Women's Fashion Handbag",
            category: "Accessories",
            price: 699,
            oldPrice: 1399,
            rating: 4.5,
            reviews: 620,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKDbUuKKpp8V3gtgHlJuuO3mu10DwCcyB_7BO1YH3HfA&s=10"
        }

    ];






   
                            // FURNITURE PRODUCTS
        

        const furnitureProducts = [

            {
                id:13001,
                name: "Modern 3-Seater Sofa",
                price: 24999,
                oldPrice: 32999,
                rating: 4.5,
                image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
                description: "Modern 3-seater sofa with comfortable cushioning, stylish fabric upholstery and a strong frame. Perfect for living rooms and family spaces."
            },

            {
                id:13002,
                name: "King Size Wooden Bed",
                price: 28999,
                oldPrice: 37999,
                rating: 4.6,
                image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
                description: "Spacious king size wooden bed with a sturdy frame and elegant design. Provides comfortable sleeping space while adding a premium look to the bedroom."
            },

            {
                id: 13003,
                name: "Wooden Dining Chair",
                price: 3499,
                oldPrice: 4999,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfG52HOFAON000J9oXP9l0btNvs8zS9SxvJWfmyTr9lw&s=10",
                description: "Strong wooden dining chair with a comfortable seat and classic finish. Suitable for dining rooms, kitchens and everyday family meals."
            },

            {
                id: 13004,
                name: "6-Seater Dining Table",
                price: 17999,
                oldPrice: 23999,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdkibyqja8zeuzrtJjy6IS8kREFJ53ErHR75sCCEpT3g&s=10",
                description: "Elegant 6-seater dining table designed for family meals and gatherings. Its spacious tabletop and sturdy construction provide everyday comfort and durability."
            },

            {
                id: 13005,
                name: "3-Door Wardrobe",
                price: 21999,
                oldPrice: 28999,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSdkfFLZ_KWe0FKV0Hzq670e3wpz42_OG_2l5RFdyyLg&s=10",
                description: "Large 3-door wardrobe with spacious storage sections for clothes, accessories and daily essentials. Ideal for keeping your bedroom organized."
            },

            {
                id: 13006,
                name: "Dressing Table with Mirror",
                price: 12999,
                oldPrice: 16999,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7U7QfdCQqHZGXsZB9j0JqIV870KVXxegoHJ-yja509Q&s=10",
                description: "Stylish dressing table with a large mirror and useful storage space. Perfect for organizing cosmetics, accessories and everyday grooming essentials."
            },

            {
                id: 13007,
                name: "Wooden Bookshelf",
                price: 6999,
                oldPrice: 8999,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBcNI9ZnuBiBIugKx5HW5E92VREl4TAVLSlbkv66DyAg&s=10",
                description: "Multi-level wooden bookshelf with spacious shelves for books, decorative items and office essentials. Great for homes, study rooms and offices."
            },

            {
                id:13008,
                name: "Computer Study Table",
                price: 7499,
                oldPrice: 9999,
                rating: 4.2,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoLM3xzaSZjELLC0u14e1FMYt1OktpZ42U_nzAzehOWg&s=10",
                description: "Compact computer study table with a practical work surface and storage space. Suitable for students, work-from-home setups and everyday computer use."
            },

            {
                id: 13009,
                name: "Ergonomic Office Chair",
                price: 8999,
                oldPrice: 11999,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgfcg2ExwtVtQmkn8IVUTTIjIlWoHB3QLkZKz0legdTQ&s=10",
                description: "Ergonomic office chair with comfortable cushioning, supportive backrest and adjustable seating. Designed for long hours of office work and study."
            },

            {
                id: 13010,
                name: "Recliner Sofa Chair",
                price: 15999,
                oldPrice: 20999,
                rating: 4.6,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSowZGDDffUGhSI5bVhvaR50FXpRTDKMzu6vFkJw_6xPg&s=10",
                description: "Comfortable recliner sofa chair with soft cushioning and relaxing seating position. Perfect for reading, watching movies and relaxing at home."
            },

            {
                id:13011,
                name: "Wooden Storage Cabinet",
                price: 9999,
                oldPrice: 13999,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-mYXGW3l63O2-XIlkme7s0eEPTqtf5bII3QuiCkxFKA&s=10",
                description: "Spacious wooden storage cabinet designed for organizing household items, documents and accessories. Its compact design fits easily into different rooms."
            },

            {
                id: 13012,
                name: "Bedside Table",
                price: 3999,
                oldPrice: 5499,
                rating: 4.2,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4-buFd4l8hBUBHIjCiDQqBep_dypP3SgEDMRncZqnJA&s=10",
                description: "Compact bedside table with useful storage space for books, lamps, phones and personal essentials. A practical addition to any bedroom."
            },

            {
                id: 13013,
                name: "Foldable Study Chair",
                price: 2499,
                oldPrice: 3499,
                rating: 4.1,
                image: "https://images.unsplash.com/photo-1549497538-303791108f95?auto=format&fit=crop&w=700&q=80",
                description: "Lightweight foldable study chair with a comfortable seat and space-saving design. Easy to store and suitable for study rooms, offices and occasional seating."
            },

            {
                id: 13014,
                name: "L-Shaped Sofa",
                price: 31999,
                oldPrice: 41999,
                rating: 4.7,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCbehaZhk5gkPQemp4ueLWI6OccPvqmPBKwj6vM5bCUg&s=10",
                description: "Spacious L-shaped sofa with soft cushioning and modern styling. Ideal for large living rooms, family gatherings and comfortable everyday seating."
            },

            {
                id: 13015,
                name: "TV Entertainment Unit",
                price: 10999,
                oldPrice: 14999,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC68JCi1Z6QF9XAtg6jqSIc1nkloRi46ClHd8BmW5Fig&s=10",
                description: "Modern TV entertainment unit with storage sections for media devices, remotes and accessories. Designed to keep your entertainment area neat and stylish."
            },

            {
                id:13016,
                name: "Wooden Coffee Table",
                price: 5999,
                oldPrice: 7999,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsJjbZKWMUhQAEkK8caM1lA7ubUnYvBGjgxRDIpNN21w&s=10",
                description: "Elegant wooden coffee table with a spacious tabletop for drinks, books and decorative items. Perfect for modern living rooms and seating areas."
            },

            {
                id: 13017,
                name: "Shoe Rack",
                price: 6499,
                oldPrice: 8499,
                rating: 4.2,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWBw_WUT67nWwirXu18PUteQISMROs_Jp3kHMJ1zaQUQ&s=10",
                description: "Practical shoe rack with multiple storage levels for organizing footwear. Its compact structure helps keep entryways and bedrooms clean and organized."
            },

            {
                id: 13018,
                name: "Plastic Storage Cabinet",
                price: 4499,
                oldPrice: 5999,
                rating: 4.1,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpfX8MYtAO3sIqY9e65KEwahmrp-tNMj2T7MsLQCJCog&s=10",
                description: "Lightweight plastic storage cabinet with multiple compartments for clothes, accessories and household items. Easy to clean and convenient for everyday storage."
            },

            {
                id: 13019,
                name: "Accent Lounge Chair",
                price: 8999,
                oldPrice: 11999,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEG2LAGwdUKVWG07uQpTt4IoyOfcmk0IuYGJY8lFwSbw&s=10",
                description: "Stylish accent lounge chair with comfortable cushioning and modern design. Adds a premium decorative touch to living rooms, bedrooms and reading corners."
            },

            {
                id: 13020,
                name: "Queen Size Bed",
                price: 22999,
                oldPrice: 29999,
                rating: 4.5,
                image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
                description: "Comfortable queen size bed with a sturdy frame and elegant appearance. Designed to provide reliable support and a relaxing sleeping experience."
            }

        ];





         /* =====================================================
                               PRODUCT DATA
        ===================================================== */

        const jewelleryProducts = [

            {
                id: 8001,
                name: "Gold Designer Bangles",
                category: "Bangles",
                price: 2499,
                oldPrice: 3999,
                rating: "★★★★★",
                reviews: 142,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQC8OTGtT1prPTD13-SZiBbXKpureuFO3XTqIqZZ33Kg&s=10",
                description: "Elegant gold designer bangles perfect for festive occasions, weddings and traditional outfits."
            },

            {
                id: 8002,
                name: "Diamond Bracelet",
                category: "Bracelets",
                price: 3499,
                oldPrice: 5499,
                rating: "★★★★★",
                reviews: 118,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC1l1-qHneyGNtPD-Tm5rDo1Cq94ORs8yzdHwSPYKW5w&s=10",
                description: "Elegant diamond-style bracelet designed to add a premium touch to your look."
            },

            {
                id: 8003,
                name: "Pearl Drop Earrings",
                category: "Earrings",
                price: 899,
                oldPrice: 1499,
                rating: "★★★★☆",
                reviews: 96,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ85r1iA8l6lbPNCge7YBBg0snC8lom9vhuB6V7uSEH2A&s=10",
                description: "Beautiful pearl drop earrings suitable for casual outings, parties and special occasions."
            },

            {
                id: 8004,
                name: "Gold Ring",
                category: "Rings",
                price: 1999,
                oldPrice: 3299,
                rating: "★★★★★",
                reviews: 135,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb0pvhk3EPMzsOIdegm8fP1CYCnCSEXonxSlE89K6GZQ&s=10",
                description: "Classic gold-style ring with an elegant design for everyday and special wear."
            },

            {
                id: 8005,
                name: "Traditional Nose Ring",
                category: "Nose Rings",
                price: 599,
                oldPrice: 999,
                rating: "★★★★☆",
                reviews: 74,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQm9-2C59NgsV_4sDHwodBURaeWGyFEMlJxswv316a3RQ&s=10",
                description: "Traditional nose ring that beautifully complements ethnic and festive outfits."
            },

            {
                id: 8006,
                name: "Designer Gold Necklace",
                category: "Necklaces",
                price: 4999,
                oldPrice: 7999,
                rating: "★★★★★",
                reviews: 168,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFyOAr2ozRAu7LONd6yKRDJo0JqH6vswoeh-lFD52o11qk56oRauTxOEQ&s=10",
                description: "Designer necklace with a rich traditional look, perfect for weddings and celebrations."
            },

            {
                id: 8007,
                name: "Silver Anklet",
                category: "Anklets",
                price: 799,
                oldPrice: 1299,
                rating: "★★★★★",
                reviews: 109,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx0VUCdwP8dSMr7t5BnsuvIZLPjm76DxEnsYSGqjEfbg&s=10",
                description: "Stylish silver anklet designed for traditional and everyday fashion."
            },

            {
                id: 8008,
                name: "Bridal Jewellery Set",
                category: "Jewellery Sets",
                price: 5499,
                oldPrice: 8999,
                rating: "★★★★★",
                reviews: 187,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK1FQRojId-5W3b8GclwnvvGjmmlylxlW2TZxu8lm-4Q&s=10",
                description: "Beautiful bridal jewellery set designed for weddings, receptions and festive occasions."
            },

            {
                id: 8009,
                name: "Kundan Earrings",
                category: "Earrings",
                price: 1299,
                oldPrice: 2099,
                rating: "★★★★★",
                reviews: 128,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj8KrjpvSOAqiyEW6qf0u_s36kz73jHUBJUb8e5TGojA&s=10",
                description: "Traditional Kundan earrings that add elegance to ethnic and festive outfits."
            },

            {
                id: 8010,
                name: "Gold Pendant Set",
                category: "Pendants",
                price: 1899,
                oldPrice: 2999,
                rating: "★★★★☆",
                reviews: 84,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSx-2N8p8EUtvmQu1TsMKHM_PQLiegDk6OqSB6D-JssXw&s=10",
                description: "Elegant pendant set designed for simple, stylish and sophisticated everyday looks."
            },

            {
                id: 8011,
                name: "Oxidised Silver Jhumka",
                category: "Jhumkas",
                price: 649,
                oldPrice: 999,
                rating: "★★★★★",
                reviews: 156,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRs0DRWxfXv0Q6ww4pNAe1vjkikMnuYP1eZZMehw0ZgRQ&s=10",
                description: "Trendy oxidised silver jhumkas perfect for ethnic, casual and festive outfits."
            },

            {
                id: 8012,
                name: "American Diamond Necklace",
                category: "Necklaces",
                price: 2799,
                oldPrice: 4499,
                rating: "★★★★★",
                reviews: 143,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmsOCq1twpYgQvKlYvcUMiGFJ_LdY9YygN-1C5Zvn4Bw&s=10",
                description: "Sparkling American Diamond necklace for parties, celebrations and special occasions."
            },

            {
                id: 8013,
                name: "Pearl Bracelet",
                category: "Bracelets",
                price: 999,
                oldPrice: 1599,
                rating: "★★★★☆",
                reviews: 89,
                image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80",
                description: "Elegant pearl bracelet that gives a classy and graceful finish to your outfit."
            },

            {
                id: 8014,
                name: "Ruby Stone Ring",
                category: "Rings",
                price: 1499,
                oldPrice: 2499,
                rating: "★★★★★",
                reviews: 102,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbelqROagEU9SuHkG2gWwXD-fMqcxJNFvWKY2ChTPILg&s=10",
                description: "Stylish ruby stone ring with an attractive design for festive and special occasions."
            },

            {
                id: 8015,
                name: "Traditional Maang Tikka",
                category: "Maang Tikka",
                price: 899,
                oldPrice: 1499,
                rating: "★★★★★",
                reviews: 117,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdIVXdJ7WjAgKVldaoUd20G240bcdSNeQsJjTYJkUUKw&s=10",
                description: "Beautiful traditional maang tikka perfect for bridal, festive and wedding looks."
            },

            {
                id: 8016,
                name: "Gold Chain",
                category: "Chains",
                price: 2999,
                oldPrice: 4799,
                rating: "★★★★★",
                reviews: 131,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU_0sRkbm1mwa8869DrWXrS0TEAiBOf_dVfzB0fSicpw&s=10",
                description: "Classic gold-style chain with a simple and elegant design for everyday wear."
            },

            {
                id: 8017,
                name: "Designer Hoop Earrings",
                category: "Earrings",
                price: 749,
                oldPrice: 1199,
                rating: "★★★★☆",
                reviews: 93,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjBy4AjooDysLO3I9-E1Mb0wumzS8ezmJ1d6ZjMK4ovw&s=10",
                description: "Modern hoop earrings perfect for casual outfits, parties and everyday styling."
            },

            {
                id: 8018,
                name: "Silver Toe Rings",
                category: "Toe Rings",
                price: 499,
                oldPrice: 799,
                rating: "★★★★★",
                reviews: 81,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThNtBGZhvh42JTfNHgBvBbyVs-wqoMz7kS--PQpz46xw&s=10",
                description: "Stylish silver toe rings with a traditional design for everyday ethnic wear."
            },

            {
                id: 8019,
                name: "Kundan Jewellery Set",
                category: "Jewellery Sets",
                price: 3299,
                oldPrice: 5499,
                rating: "★★★★★",
                reviews: 164,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuJBMGKNoHrKLZ4a9RkdzHHvDtp0FbX7QaT1GdXfNyAg&s=10",
                description: "Beautiful Kundan jewellery set designed for weddings, festivals and traditional occasions."
            },

            {
                id: 8020,
                name: "Temple Jewellery Necklace",
                category: "Traditional Jewellery",
                price: 3899,
                oldPrice: 6299,
                rating: "★★★★★",
                reviews: 149,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRu4lfZDKBYM3EGYkYY87B4Gux6fYXNfR-EhmD_4HG1Nw&s=10",
                description: "Traditional temple jewellery necklace with an elegant ethnic design for special occasions."
            }

        ];




        /* =====================================================
                     KIDS PRODUCTS
===================================================== */

const kidsProducts = [

    {
        id: 5001,
        name: "Girls Floral Frock",
        category: "Girls Fashion",
        price: 799,
        oldPrice: 1099,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIT-D6w67dVk9-IYROnnGbSVDsm4OO3IdM73raeu8Hig&s",
        description: "Beautiful floral frock designed for girls with a comfortable and stylish fit."
    },

    {
        id: 5002,
        name: "Girls Party Dress",
        category: "Girls Fashion",
        price: 999,
        oldPrice: 1999,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0xHKeXdnfcQ0rjtLEVWQ2kcBCQM9Zr6bKglaanw1XgA&s=10",
        description: "Stylish party dress perfect for birthdays, celebrations and special occasions."
    },

    {
        id: 5003,
        name: "Girls Top & Skirt Set",
        category: "Girls Fashion",
        price: 749,
        oldPrice: 1000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDEiy_tt6sNqOwc2Z9a9Cs_8lM7hSd2JKwqY50OFe7lw&s=10",
        description: "Cute and comfortable top with matching skirt for everyday kids fashion."
    },

    {
        id: 5004,
        name: "Girls Denim Jeans",
        category: "Girls Fashion",
        price: 699,
        oldPrice: 999,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5QeI6h3pCBn68FQA3TsImmWkH7Rl0KoxulaOHKPlaAA&s=10",
        description: "Comfortable denim jeans with a trendy look for active girls."
    },

    {
        id: 5005,
        name: "Girls Ethnic Dress",
        category: "Girls Fashion",
        price: 899,
        oldPrice: 1599,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlSlV-FtP3EnvMtuWKCx807oR9kRR-ygzotHGjx-FJjw&s=10",
        description: "Traditional ethnic outfit designed beautifully for festive occasions."
    },

    {
        id: 5006,
        name: "Boys Cotton T-Shirt",
        category: "Boys Fashion",
        price: 449,
        oldPrice: 999,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxbpcq61PkoNiEFiDZyIvisug9AHfY8HM_qGDL3cnVSQ&s=10",
        description: "Soft cotton T-shirt with a comfortable fit for everyday wear."
    },

    {
        id: 5007,
        name: "Boys Casual Shirt",
        category: "Boys Fashion",
        price: 599,
        oldPrice: 990,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2C6TL8iLT-P5MyeGL0hv1iaYy2y4SsiyiPHvBd6_m7w&s=10",
        description: "Smart casual shirt suitable for school events, outings and family occasions."
    },

    {
        id: 5008,
        name: "Boys Slim Fit Jeans",
        category: "Boys Fashion",
        price: 749,
        oldPrice: 1394,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4bhZiHRayxwYSyfIEhdXcGwWEEah_4cfvAuanxUORwA&s=10",
        description: "Trendy slim-fit jeans offering comfort and everyday durability."
    },

    {
        id: 5009,
        name: "Boys Kurta Set",
        category: "Boys Fashion",
        price: 849,
        oldPrice: 1580,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl_6vhfJCrWNHjhZZC6h4B-ZJk34LIG1DIx8U3DMZAOg&s=10",
        description: "Traditional kurta set perfect for festivals and special family celebrations."
    },

    {
        id: 5010,
        name: "Boys Hooded Jacket",
        category: "Boys Fashion",
        price: 899,
        oldPrice: 1699,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6VjwElvRzzYlD0Jwl1I1QmdZYSH7oKYHA24yk30rMcQ&s",
        description: "Warm and stylish hooded jacket for cool weather and outdoor activities."
    },

    {
        id: 5011,
        name: "Cute Baby Doll",
        category: "Dolls & Toys",
        price: 499,
        oldPrice: 690,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRK9LQARSbT487itrk9wkIDTpYsWnY-6iZjnujrcjwiLw&s",
        description: "Cute doll with beautiful clothes, perfect for imaginative play."
    },

    {
        id: 5012,
        name: "Fashion Doll Set",
        category: "Dolls & Toys",
        price: 699,
        oldPrice: 1099,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeyZjpe9nzRLli6UpJBnQt31rLCP--GnvgG-a3tMRi1Q&s",
        description: "Fun fashion doll set with colourful accessories and outfits."
    },

    {
        id: 5013,
        name: "Soft Teddy Bear",
        category: "Dolls & Toys",
        price: 549,
        oldPrice: 899,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFjE6-DEic0G1I42-4CTOEhLmD0CTKLYELt1vOCPJmMw&s=10",
        description: "Soft and cuddly teddy bear made for hugs and playful moments."
    },

    {
        id: 5014,
        name: "Mini Toy Car",
        category: "Toys & Vehicles",
        price: 399,
        oldPrice: 599,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScD7zyENJs5ZzWGab-L8Lmlhf76miyGMEbPwFF9bgmcw&s",
        description: "Colourful mini toy car for fun indoor and outdoor play."
    },

    {
        id: 5015,
        name: "Remote Control Car",
        category: "Toys & Vehicles",
        price: 899,
        oldPrice: 1399,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrjQ_9KiptiCmbl1TpqL1AWOvyWsyCI2_HtK-IqjbLUA&s=10",
        description: "Exciting remote control car with easy controls for kids."
    },

    {
        id: 5016,
        name: "Building Blocks Set",
        category: "Educational Toys",
        price: 599,
        oldPrice: 999,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHQMVL4aQ5WdFvZd_HYAMj24tiSSFGITdyihz-HLCnsQ&s=10",
        description: "Creative building blocks that encourage imagination and problem solving."
    },

    {
        id: 5017,
        name: "Educational Puzzle",
        category: "Games",
        price: 349,
        oldPrice: 589,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKUbCO_aOI-VXeZDCXO6RL2obk09P7dcoOjGbEitZqYw&s=10",
        description: "Fun educational puzzle that helps children improve concentration and thinking."
    },

    {
        id: 5018,
        name: "Kids Board Game",
        category: "Games",
        price: 499,
        oldPrice: 889,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnQRu2e_U3nkB883SCSlIXAN3CjXLBhFRKK6_CM2T4uw&s=10",
        description: "Entertaining family board game for fun and interactive play."
    },

    {
        id: 5019,
        name: "Kids Cricket Set",
        category: "Outdoor Games",
        price: 699,
        oldPrice: 999,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRZkxG9ArKT_g0mdvqjQYcGOshUZXz4hJdK8hFATXW6w&s=10",
        description: "Colourful cricket set designed for fun outdoor games."
    },

    {
        id: 5020,
        name: "Drawing & Art Kit",
        category: "Creative Toys",
        price: 549,
        oldPrice: 1099,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ34tnw6c_P0SgHJK1geNHWohGWzx_m_bGcqcX1uJeV0A&s=10",
        description: "Creative art kit with colourful supplies for drawing and artistic activities."
    }

];













/* =====================================================
                            PRODUCT DATA
        ===================================================== */

        const menswearProducts = [

            // ==================== CLOTHES ====================

            {
                id: 4001,
                name: "Men's Casual Shirt",
                category: "Shirts",
                price: 799,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd7sgacSDrWSJkbxW946jCi3MFiIARMHULJPe5oGFdFg&s=10",
                description: "Comfortable and stylish casual shirt for everyday wear."
            },

            {
                id: 4002,
                name: "Men's Formal Shirt",
                category: "Formal Wear",
                price: 999,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1ENpJfPsjcftdshJcq6FWAibq_xMQNEMj9bhncgmnRQ&s=10",
                description: "Classic formal shirt suitable for office and professional occasions."
            },

            {
                id: 4003,
                name: "Men's Polo T-Shirt",
                category: "T-Shirts",
                price: 699,
                rating: 4.2,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOu8dGIralPJyBgW4Xy4HT4qibq6nLU_LrbksjwJS5gw&s=10",
                description: "Smart polo T-shirt for casual and semi-casual looks."
            },

            {
                id: 4004,
                name: "Men's Printed T-Shirt",
                category: "T-Shirts",
                price: 499,
                rating: 4.1,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDGU-Ji5Ek_1niduBbenrGlQSb4rh1-7L8sUc4bZiXpQ&s=10",
                description: "Trendy printed T-shirt for everyday casual wear."
            },

            {
                id: 4005,
                name: "Men's Slim Fit Jeans",
                category: "Jeans",
                price: 1299,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRebqbUfLUiFnjqU3dahXd210tjxxPzKBmpweaGAOYAgQ&s=10",
                description: "Modern slim-fit jeans for stylish everyday outfits."
            },

            {
                id: 4006,
                name: "Men's Cotton Kurta",
                category: "Ethnic Wear",
                price: 899,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0gO4DTE1tl79CeRDQ4etF8hNjjmdpvLefp38A_okhoA&s=10",
                description: "Traditional cotton kurta perfect for festive occasions."
            },

            {
                id: 4007,
                name: "Men's Blazer",
                category: "Blazers",
                price: 2499,
                rating: 4.6,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2TwfQFsP5Luy6oyq3dU5ykEoqJQ2CocP0fpZdPlZ6kg&s=10",
                description: "Elegant men's blazer for parties and special occasions."
            },


            // ==================== SHOES ====================

            {
                id: 4008,
                name: "Men's Running Shoes",
                category: "Shoes",
                price: 1599,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9_Z-2Z_Zpkb8zMGy2xo541wmbhvirEDhKSQqQK6Dp_w&s=10",
                description: "Lightweight running shoes designed for comfort and daily workouts."
            },

            {
                id: 4009,
                name: "Men's Casual Sneakers",
                category: "Shoes",
                price: 1399,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy5CzA4zEgGgge1jrMMCiG1aQfBEWbSTd_Xnf3tL32LA&s",
                description: "Stylish casual sneakers for everyday fashion."
            },

            {
                id: 4010,
                name: "Men's Formal Shoes",
                category: "Shoes",
                price: 1899,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5pxZK8Youf8J6llcKPQgGpW3awwL5lkYIEVdRzI0qjA&s=10",
                description: "Classic formal shoes suitable for office and special occasions."
            },

            {
                id: 4011,
                name: "Men's Sports Shoes",
                category: "Sports Shoes",
                price: 1699,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmKImYteIntYHTQCogmvnW_f6t8lQr_7VRU7b3JKNd4Q&s=10",
                description: "Comfortable sports shoes for active lifestyles."
            },


            // ==================== SLIPPERS ====================

            {
                id: 4012,
                name: "Men's Casual Slippers",
                category: "Slippers",
                price: 399,
                rating: 4.2,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpPNQdaaDqQ8nBnALGosKLIWP2Z8Beu4G2iyoRqK5g1w&s",
                description: "Comfortable everyday slippers for home and outdoor use."
            },

            {
                id: 4013,
                name: "Men's Flip Flops",
                category: "Slippers",
                price: 299,
                rating: 4.1,
                image: "https://www.regalshoes.in/cdn/shop/files/GRMA05TAN_1_ec3bbed6-1c81-4fff-b9bd-3a89de473307.jpg?v=1757492231&width=600",
                description: "Lightweight flip flops perfect for casual everyday wear."
            },

            {
                id: 4014,
                name: "Men's Premium Slippers",
                category: "Slippers",
                price: 599,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHLta4iv2AP2p4OLfhOZ3n2pLdFvLECnCPIPhgdgb3Tw&s=10",
                description: "Premium comfortable slippers with a stylish design."
            },


            // ==================== WATCHES ====================

            {
                id: 4015,
                name: "Men's Classic Analog Watch",
                category: "Watches",
                price: 1299,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYPUbVWPrRtvdREFKxoOMrL5b9OcdWVkGNaQTWayFZEA&s=10",
                description: "Classic analog watch with a stylish design for everyday wear."
            },

            {
                id: 4016,
                name: "Men's Luxury Watch",
                category: "Watches",
                price: 2499,
                rating: 4.6,
                image: "https://m.media-amazon.com/images/I/71Lrlp5k4KL._AC_UY1000_.jpg",
                description: "Premium-looking watch for parties and special occasions."
            },

            {
                id: 4017,
                name: "Men's Sports Watch",
                category: "Watches",
                price: 1599,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy4JCOv2LgKnSygsfo6H4GTdS3kKpHTumhIIJPIvIoEQ&s=10",
                description: "Sporty watch designed for active and casual lifestyles."
            },

            {
                id: 4018,
                name: "Men's Digital Watch",
                category: "Watches",
                price: 899,
                rating: 4.2,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQUS28nDd81VgORoptP6q-n7VYf0-D9np9fCz477dTXg&s",
                description: "Modern digital watch with a clean and stylish appearance."
            },


            // ==================== ACCESSORIES ====================

            {
                id: 4019,
                name: "Men's Leather Wallet",
                category: "Accessories",
                price: 699,
                rating: 4.4,
                image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=80",
                description: "Classic leather wallet with multiple compartments."
            },

            {
                id: 4020,
                name: "Men's Sunglasses",
                category: "Accessories",
                price: 799,
                rating: 4.3,
                image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80",
                description: "Stylish sunglasses for a modern and fashionable look."
            }

        ];










        
/* =====================================================
                    PETS PRODUCTS
===================================================== */

const petsProducts = [

    {
        id:11001,
        name:"Premium Dog Food",
        price:799,
        oldPrice:999,
        rating:4.7,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuEdAkSC_TALyaVqYMvkeMZcxIwg0_auKe04px5M49lA&s",
        description:"Nutritious everyday dog food prepared to provide balanced nutrition and a tasty meal for your beloved pet."
    },

    {
        id:11002,
        name:"Healthy Cat Food",
        price:699,
        oldPrice:899,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL8pgeJsK_SXUetGj9m2Bol3pOLInSMFfHKDOz3RXRZA&s=10",
        description:"Tasty cat food designed for everyday feeding with a delicious flavour that cats can enjoy as part of their daily meals."
    },

    {
        id:11003,
        name:"Dog Chew Bone",
        price:249,
        oldPrice:349,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxrxeWb8aV1_OL2BAOT6sg69O_kIaWHhnnKkA24zDD_Q&s=10",
        description:"Durable chew toy designed to keep dogs entertained and engaged during playtime while satisfying their natural chewing instinct."
    },

    {
        id:11004,
        name:"Adjustable Dog Collar",
        price:299,
        oldPrice:399,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnpFVtKwqBDKzp-dZ2NLvl4_YvjOQvK7i6J-YR9QSg2w&s",
        description:"Comfortable adjustable dog collar with a secure design suitable for everyday walks, outdoor activities and regular use."
    },

    {
        id:11005,
        name:"Dog Walking Leash",
        price:349,
        oldPrice:449,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTpS4Ul9_MyePU9Vqjt6X_Y72qujsjoOHaPRY7ZMZvkA&s",
        description:"Strong and comfortable walking leash designed to provide convenient control during daily walks and outdoor adventures with your dog."
    },

    {
        id:11006,
        name:"Cat Collar",
        price:199,
        oldPrice:299,
        rating:4.4,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRitUNvuVk-6bGqCrIAg_fWrk_YF_lkQaPiE45jaxQLjw&s=10",
        description:"Lightweight and comfortable cat collar designed for everyday use with an adjustable fit for your feline companion."
    },

    {
        id:11007,
        name:"Comfort Pet Bed",
        price:899,
        oldPrice:1199,
        rating:4.7,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlcOhAO-Cit9bgOA8FieZ6mj1Z_MDpO9vDtqP3S5gmTg&s",
        description:"Soft and comfortable pet bed that gives dogs and cats a cosy place to relax, rest and sleep comfortably at home."
    },

    {
        id:11008,
        name:"Interactive Pet Toy",
        price:299,
        oldPrice:399,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRneOPhi4hAKjsKm4dKuqrPXbczi6YEe3OpXyc6zbooJg&s=10",
        description:"Fun interactive pet toy designed to encourage movement, play and engagement while keeping your pets entertained."
    },

    {
        id:11009,
        name:"Cat Scratching Post",
        price:699,
        oldPrice:899,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1t2Nqxzp7zMn3AUf74MFAfGzo_tY4S9lZcnUWYWIX9w&s",
        description:"Sturdy cat scratching post designed to provide a dedicated scratching surface and an enjoyable activity for indoor cats."
    },

    {
        id:11010,
        name:"Pet Food Bowl",
        price:249,
        oldPrice:349,
        rating:4.4,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNujmLc1R15zP-WuEJukCi_4lMi2M4FyH6Gx_v93YBOw&s=10",
        description:"Convenient pet food bowl with a simple design suitable for serving everyday meals to dogs and cats."
    },

    {
        id:11011,
        name:"Automatic Water Bowl",
        price:599,
        oldPrice:799,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRbzlDSd93kYwVc3XAm_-dez9oOYt9Ni7hPM1VgSmgTQ&s=10",
        description:"Convenient pet water bowl designed to make providing fresh drinking water easier throughout the day."
    },

    {
        id:11012,
        name:"Pet Grooming Brush",
        price:299,
        oldPrice:399,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPLilLyOJ3We1x_nhVyVhCJ4oKGzU6mIhVK1FTH0Hqxg&s=10",
        description:"Gentle grooming brush designed to help remove loose fur and keep your pet's coat clean, neat and comfortable."
    },

    {
        id:11013,
        name:"Pet Nail Clipper",
        price:229,
        oldPrice:299,
        rating:4.4,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXqZaGMZ23Hk_JxFXs42T2Ibmlxx1cXl4HYlE3frmrlg&s",
        description:"Easy-to-use pet nail clipper designed for convenient home grooming and regular nail care for dogs and cats."
    },

    {
        id:11014,
        name:"Gentle Pet Shampoo",
        price:349,
        oldPrice:449,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgixuVBo2Yw7eo1H7cxL5Dqvszi7ZIp3KNoHgOxr-aLw&s=10",
        description:"Gentle pet shampoo designed for regular bathing and cleaning while helping keep your pet's coat fresh and comfortable."
    },

    {
        id:11015,
        name:"Pet Dental Care Kit",
        price:399,
        oldPrice:499,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_8siD_YM6t9faXP5nW6C3072PvHc1oXVa1wZ9HurScQ&s=10",
        description:"Pet dental care kit with useful oral-care accessories designed to support regular dental hygiene for your pet."
    },

    {
        id:11016,
        name:"Comfort Dog Harness",
        price:499,
        oldPrice:649,
        rating:4.7,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxUo6xBy2khtbOme1qRzMdJhNrl15QIL863FlrX-Dl9w&s",
        description:"Comfortable dog harness designed for secure fitting and convenient everyday walks, outdoor activities and training."
    },

    {
        id:11017,
        name:"Cat Litter Box",
        price:649,
        oldPrice:849,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmorjAvwYjRKU29xUwzUHn_8aYwX--xJSYW7Oe5A8q1Q&s",
        description:"Practical cat litter box with a convenient design that provides cats with a comfortable and easy-to-maintain private space."
    },

    {
        id:11018,
        name:"Pet Hair Remover",
        price:249,
        oldPrice:349,
        rating:4.4,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhKNL2uTO6xBAnNTJyMjtaHC_00LFqZG37v6laJtVilw&s=10",
        description:"Useful pet hair remover designed to help clean loose fur from furniture, clothes, bedding and other household surfaces."
    },

    {
        id:11019,
        name:"Pet Travel Bag",
        price:899,
        oldPrice:1199,
        rating:4.6,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnCo12W467uu-MYpBsEJbyRl-V6Nwffn-krPMMfjc3KA&s=10",
        description:"Convenient pet travel bag designed to make short trips and journeys more comfortable and organised for small pets."
    },

    {
        id:11020,
        name:"Interactive Ball Toy",
        price:299,
        oldPrice:399,
        rating:4.5,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY0YT7ZI47KmTKljDm_dYpEnp6e-UgvhbVXh_Soi99lA&s=10",
        description:"Interactive ball toy designed to encourage active play and movement while providing fun entertainment for dogs and cats."
    }

];







 /* =====================================================
                            PRODUCT DATA
        ===================================================== */

        const shoppingProducts = [

            {
                id: 3001,
                name: "Elegant Women's Designer Saree",
                category: "Women Fashion",
                price: 1299,
                oldPrice: 2599,
                rating: 4.7,
                reviews: 850,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsvreM6Chz_NsVbV27YFv2KMvMzJc0d9zl5IjCTH9tEA&s=10"
            },

            {
                id: 3002,
                name: "Women's Stylish Party Dress",
                category: "Women Fashion",
                price: 899,
                oldPrice: 1799,
                rating: 4.5,
                reviews: 620,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUeOTK9CVOF1MOeIzodmj1LRJ8HMAAyeArdl6hAkbAgA&s=10"
            },

            {
                id: 3003,
                name: "Premium Fashion Jewellery Set",
                category: "Jewellery",
                price: 599,
                oldPrice: 1199,
                rating: 4.6,
                reviews: 740,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcvDDG_yxs2a99JJAMOVjZWHg6b6zqLgoukakie9PooQ&s=10"
            },

            {
                id: 3004,
                name: "Women's Premium Handbag",
                category: "Accessories",
                price: 799,
                oldPrice: 1599,
                rating: 4.5,
                reviews: 510,
                image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3005,
                name: "Women's Trendy Sneakers",
                category: "Women's Shoes",
                price: 999,
                oldPrice: 1999,
                rating: 4.4,
                reviews: 430,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS10T4Ohttx6XwG7L9otfpdr0D4MAs0LZlpEsFTPU8l1g&s=10"
            },

            {
                id: 3006,
                name: "Men's Elegant Fashion Watch",
                category: "Women's Watch",
                price: 699,
                oldPrice: 1399,
                rating: 4.3,
                reviews: 390,
                image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3007,
                name: "Women's Stylish Kurti",
                category: "Women Fashion",
                price: 649,
                oldPrice: 1299,
                rating: 4.5,
                reviews: 480,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlRTEV9TECoBwCFonpFwVQzlCwJM2GKh8sALJswi48Tg&s"
            },

            {
                id: 3008,
                name: "Women's Classic Sunglasses",
                category: "Accessories",
                price: 399,
                oldPrice: 799,
                rating: 4.2,
                reviews: 320,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1kMmK3XdE_sKuOue93IBd7XIenNZcps5g0mvC9KKHJg&s=10"
            },

            {
                id: 3009,
                name: "Men's Premium Casual Shirt",
                category: "Men Fashion",
                price: 749,
                oldPrice: 1499,
                rating: 4.5,
                reviews: 560,
                image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3010,
                name: "Men's Classic Cotton T-Shirt",
                category: "Men Fashion",
                price: 499,
                oldPrice: 999,
                rating: 4.4,
                reviews: 690,
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3011,
                name: "Men's Slim Fit Blue Jeans",
                category: "Men Fashion",
                price: 899,
                oldPrice: 1799,
                rating: 4.3,
                reviews: 470,
                image: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3012,
                name: "Men's Premium Running Shoes",
                category: "Men's Shoes",
                price: 1199,
                oldPrice: 2399,
                rating: 4.6,
                reviews: 810,
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3013,
                name: "Men's Luxury Analog Watch",
                category: "Men's Watch",
                price: 999,
                oldPrice: 1999,
                rating: 4.7,
                reviews: 730,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXKRqZFGpyX6P93RRfeoqWynl87SlfwRfFedd1CuHhZA&s=10"
            },

            {
                id: 3014,
                name: "Men's Leather Wallet",
                category: "Accessories",
                price: 449,
                oldPrice: 899,
                rating: 4.5,
                reviews: 610,
                image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3015,
                name: "Men's Stylish Sunglasses",
                category: "Accessories",
                price: 499,
                oldPrice: 999,
                rating: 4.4,
                reviews: 450,
                image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3016,
                name: "Premium Travel Backpack",
                category: "Bags",
                price: 899,
                oldPrice: 1799,
                rating: 4.6,
                reviews: 520,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3017,
                name: "Large Stylish Travel Bag",
                category: "Travel",
                price: 1099,
                oldPrice: 2199,
                rating: 4.5,
                reviews: 390,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8J8wBa0a3RCOMoQt2QUTe9xMWeXy7OVIKidQmkaJQxw&s=10"
            },

            {
                id: 3018,
                name: "Premium Cotton Bedsheet Set",
                category: "Home",
                price: 799,
                oldPrice: 1599,
                rating: 4.4,
                reviews: 410,
                image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3019,
                name: "Decorative Cushion Cover Set",
                category: "Home Decor",
                price: 399,
                oldPrice: 799,
                rating: 4.3,
                reviews: 280,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmGfJWcmQiUCdm4ewUB8Sgv43S1YexOREkmOo9j0ZCNw&s"
            },

            {
                id: 3020,
                name: "Stainless Steel Water Bottle",
                category: "Daily Use",
                price: 349,
                oldPrice: 699,
                rating: 4.6,
                reviews: 850,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8VdNTInrTwkNNjgY1kGxfn4me-UZGcLE8M1SP1BDGcg&s=10"
            },

            {
                id: 3021,
                name: "Premium Coffee Mug Set",
                category: "Kitchen",
                price: 299,
                oldPrice: 599,
                rating: 4.4,
                reviews: 350,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSb-4gMOgY5gTZbDGZm6Y4rgSMwrAWY8H8dCnON9W9bg&s"
            },

            {
                id: 3022,
                name: "Kitchen Storage Container Set",
                category: "Kitchen",
                price: 699,
                oldPrice: 1399,
                rating: 4.5,
                reviews: 420,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSko6GSpkM5-QrG8WSZ2YC_OLj8VLjrOxW9PyuPT1O_GQ&s=10"
            },

            {
                id: 3023,
                name: "Modern LED Table Lamp",
                category: "Home",
                price: 549,
                oldPrice: 1099,
                rating: 4.4,
                reviews: 360,
                image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3024,
                name: "Home Storage Organizer",
                category: "Home",
                price: 449,
                oldPrice: 899,
                rating: 4.3,
                reviews: 310,
                image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3025,
                name: "Premium Makeup Kit",
                category: "Beauty",
                price: 799,
                oldPrice: 1599,
                rating: 4.5,
                reviews: 580,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEQ94Droth_4F-j6psu48D3a-1wC7rJxVyB4ASNnRDYw&s=10"
            },

            {
                id: 3026,
                name: "Women's Hair Accessories Set",
                category: "Beauty",
                price: 299,
                oldPrice: 599,
                rating: 4.3,
                reviews: 270,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH2NvJS68_YxX_AVc5hF1wXB_n6YppgwinwZZsgRBz6w&s=10"
            },

            {
                id: 3027,
                name: "Premium Fragrance Collection",
                category: "Beauty",
                price: 999,
                oldPrice: 1999,
                rating: 4.6,
                reviews: 690,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlaj1WsuXUy4I1lp5c9Egj3IjGEQ8bI7EjXipxJ7VO1A&s"
            },

            {
                id: 3028,
                name: "Unisex Casual Sneakers",
                category: "Footwear",
                price: 899,
                oldPrice: 1799,
                rating: 4.5,
                reviews: 510,
                image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3029,
                name: "Classic Leather Belt",
                category: "Men Accessories",
                price: 399,
                oldPrice: 799,
                rating: 4.4,
                reviews: 340,
                image: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=600&q=80"
            },

            {
                id: 3030,
                name: "Stylish Unisex Travel Cap",
                category: "Accessories",
                price: 249,
                oldPrice: 499,
                rating: 4.2,
                reviews: 210,
                image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=600&q=80"
            }

        ];







        
        /* =====================================================
                            STATIONERY PRODUCTS
        ===================================================== */

        const stationeryProducts = [

            {
                id: 9001,
                name: "Premium Notebook",
                price: 249,
                oldPrice: 399,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8199VirbZ9Y7zMH0AUgRlifeH5F93_B3-SLUxCOfd6g&s=10",
                description: "Premium quality notebook with smooth pages and a durable cover. Perfect for school notes, college work, office planning and everyday writing."
            },

            {
                id: 9002,
                name: "Spiral Notebook",
                price: 199,
                oldPrice: 299,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT7rpSlh_5HCwIm5OnbvB2oeSM9hpz7w7YqqghjadTjQ&s=10",
                description: "Convenient spiral notebook with easy-to-turn pages and a strong binding. Ideal for students, meetings, assignments and daily notes."
            },

            {
                id: 9003,
                name: "A4 Long Notebook",
                price: 179,
                oldPrice: 249,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTey7VlvzKYEXX9Rozj7xOfQqn5nXRCckAiDAuFLDvpJA&s",
                description: "Large A4 notebook providing plenty of writing space for assignments, project work, office notes and detailed study material."
            },

            {
                id: 9004,
                name: "School Bag",
                price: 899,
                oldPrice: 1299,
                rating: 4.5,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
                description: "Spacious school bag with multiple compartments for books, notebooks, lunch box and stationery. Comfortable design suitable for everyday school use."
            },

            {
                id: 9005,
                name: "Eraser Pack",
                price: 99,
                oldPrice: 149,
                rating: 4.2,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlFWOQOZtO9z3DU7NNkRuJMtr6p1MSkyOL_TqfEGCdMg&s=10",
                description: "Soft and smooth eraser pack designed for clean corrections without damaging paper. Useful for school, drawing and everyday writing."
            },

            {
                id: 9006,
                name: "Color Pencils Set",
                price: 299,
                oldPrice: 449,
                rating: 4.6,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwk9dcpim9_QXXuSArI9eD4HmsSg09lwRiREm7MQKWqQ&s=10",
                description: "Bright color pencil set with smooth coloring performance. Great for school projects, drawings, creative activities and art practice."
            },

            {
                id: 9007,
                name: "Sketch Pens Set",
                price: 199,
                oldPrice: 299,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbJZIU2Ak24vTYs-srFkhQhXf-r04OzvcEeK9eQ1nJcA&s=10",
                description: "Vibrant sketch pens with smooth ink flow and bright colors. Perfect for drawing, school projects, posters and creative artwork."
            },

            {
                id: 9008,
                name: "Wax Crayons Set",
                price: 149,
                oldPrice: 229,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGSQaPr6AoolXeMOyf5ng_mQS6eQJidf-LqCxutDF8cA&s=10",
                description: "Colorful wax crayons designed for smooth and easy drawing. Suitable for children, school art projects and creative coloring activities."
            },

            {
                id: 9009,
                name: "Geometry Box",
                price: 249,
                oldPrice: 349,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi0mxuOoCLBxTZHwM853Gt-X8DVUB6eeQzOAE-7VCocg&s=10",
                description: "Complete geometry box with essential mathematical instruments for students. Useful for geometry, measurements, diagrams and school assignments."
            },

            {
                id: 9010,
                name: "Maths Instrument Set",
                price: 299,
                oldPrice: 399,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMot4iXp7G7BcU1m3GL3yabNNkVppjRcXegxlLJ9iO0w&s=10",
                description: "Useful maths instrument set containing essential tools for accurate drawing, measuring and geometry practice at school or college."
            },

            {
                id: 9011,
                name: "Craft Scissors",
                price: 149,
                oldPrice: 199,
                rating: 4.2,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJU1qbLIxiOiwL1OegPADdPZ2iHhPhfcDEDfOJk2qtHg&s=10",
                description: "Sharp and comfortable craft scissors suitable for paper cutting, school projects, DIY crafts and everyday stationery work."
            },

            {
                id: 9012,
                name: "Stapler",
                price: 129,
                oldPrice: 199,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBB2EM8FTIZJM0RUyWu4d4fQ4AxqvgZZHQOH7Wl8eNjg&s=10",
                description: "Compact and easy-to-use stapler for organizing documents, school assignments and office papers. Designed for smooth everyday stapling."
            },

            {
                id: 9013,
                name: "Sticky Notes Pack",
                price: 129,
                oldPrice: 199,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEWeIFRSyLfqmwIT_ll6Mk2tf-WvZQefJ-t7DC9UkvvA&s=10",
                description: "Colorful sticky notes for reminders, quick notes, bookmarks and study organization. Useful for students, offices and home planning."
            },

            {
                id: 9014,
                name: "Document Folder",
                price: 179,
                oldPrice: 249,
                rating: 4.3,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcHvB97IVKVmVrfGarQQipd5_u0Bz9CTOWXHZP5bxDnw&s",
                description: "Durable document folder designed to keep certificates, papers, assignments and important documents safely organized."
            },

            {
                id: 9015,
                name: "File Folder Set",
                price: 249,
                oldPrice: 349,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhLvxppXnhwMEEp916dE-W6RjbfqHpGx9edt25gF8-uw&s=10",
                description: "Useful file folder set for organizing office documents, school papers, project files and important records in one place."
            },

            {
                id: 9016,
                name: "School Pencil Pouch",
                price: 199,
                oldPrice: 299,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReSKduL-QlTzYhFkCKSlk-3D3K3rEdG0chk8fUK152jQ&s=10",
                description: "Compact pencil pouch with enough space for stationery essentials. Easy to carry and ideal for school, college and everyday study."
            },

            {
                id: 9017,
                name: "Highlighter Set",
                price: 179,
                oldPrice: 279,
                rating: 4.6,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQc9OzbdIjkvvd4hRMzBZFF6gYPfnY4b-Bp9KYUvqhtag&s",
                description: "Bright highlighter set designed to mark important points in textbooks, notes and documents. Great for studying, revision and office work."
            },

            {
                id: 9018,
                name: "Sharpener Pack",
                price: 99,
                oldPrice: 149,
                rating: 4.2,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMX78iocvTtixJnaDskKXKBruan1JMfIF6bldXmVaE4g&s=10",
                description: "Compact sharpener pack designed for clean and precise pencil sharpening. Suitable for students, artists and everyday stationery use."
            },

            {
                id: 9019,
                name: "Study Planner & Organizer",
                price: 299,
                oldPrice: 449,
                rating: 4.5,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTaUy3rdBa9Sk-e4Ga4_yzjxXkjZKd9YJU-On2G32ZnA&s",
                description: "Practical study planner for organizing daily tasks, homework, goals and important activities. Helps students manage their study schedule effectively."
            },

            {
                id: 9020,
                name: "Drawing & Writing Pad",
                price: 229,
                oldPrice: 349,
                rating: 4.4,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3KSyPRux1wCJwPmqAaqzHIp1NUClqw0ey51zNDbiH8w&s",
                description: "Smooth drawing and writing pad suitable for sketches, practice work, school activities and creative ideas. Provides a comfortable surface for everyday use."
            }

        ];








        /* =====================================================
                               PRODUCT DATA
        ===================================================== */

        const westernProducts = [

            {
                id: 2001,
                name: "Elegant Black Mini Dress",
                category: "Western Dresses",
                price: 1499,
                oldPrice: 2499,
                rating: "★★★★★",
                reviews: 124,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtbFby1OWGz2BGQiS-xfovRXTHcEjrmlOXxtV-YTRkTT7ceQsy6l3mzYH8&s=10",
                description: "Elegant black mini dress perfect for parties, outings and special occasions."
            },

            {
                id: 2002,
                name: "Floral Summer Midi Dress",
                category: "Western Dresses",
                price: 1299,
                oldPrice: 2099,
                rating: "★★★★☆",
                reviews: 98,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGnXQiOaG7NUE5RPGaR7aGh60goounoNltaAfMx5IO6g&s=10",
                description: "Beautiful floral midi dress designed for a stylish summer look."
            },

            {
                id: 2003,
                name: "Off-Shoulder Party Dress",
                category: "Party Wear Dresses",
                price: 1799,
                oldPrice: 2999,
                rating: "★★★★★",
                reviews: 156,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMDX8DDNOvmJHNGByV-YAEC9ruq9u06NkZIZr_Dq7ifA&s=10",
                description: "Stylish off-shoulder party dress for celebrations and evening events."
            },

            {
                id: 2004,
                name: "Western Co-ord Set",
                category: "Co-ord Sets",
                price: 1599,
                oldPrice: 2499,
                rating: "★★★★☆",
                reviews: 87,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhALlLQS8-bbQ0yP0SxDy2-t2OI45V-9LQoRWy83U6fQ&s=10",
                description: "Trendy matching co-ord set for modern casual and party styling."
            },

            {
                id: 2005,
                name: "Denim Skirt & Top Set",
                category: "Skirts",
                price: 1399,
                oldPrice: 2199,
                rating: "★★★★★",
                reviews: 112,
                image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80https://static.cilory.com/846851-thickbox_default/golden-buttoned-denim-top-with-skirt-set.jpg",
                description: "Modern denim skirt and top combination for a fashionable everyday look."
            },

            {
                id: 2006,
                name: "Stylish Jumpsuit",
                category: "Jumpsuits",
                price: 1699,
                oldPrice: 2699,
                rating: "★★★★☆",
                reviews: 76,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmuB9pGKE_vpJq3kJijYl2CeWKqNC-X5x1bYcUskcDVQ&s=10",
                description: "Comfortable and stylish jumpsuit suitable for casual and party occasions."
            },

            {
                id: 2007,
                name: "Evening Gown Dress",
                category: "Gowns",
                price: 2499,
                oldPrice: 3999,
                rating: "★★★★★",
                reviews: 134,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGLnvZ8ENtGR5KOUTOOXRbGCGZg8EoZBPRYkMs9RB5bQ&s=10",
                description: "Elegant evening gown dress for weddings, parties and special events."
            },

            {
                id: 2008,
                name: "Short Bodycon Dress",
                category: "Short Dresses",
                price: 1199,
                oldPrice: 1999,
                rating: "★★★★☆",
                reviews: 103,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ55Tr91LJfGOp6weJoMTyG4t_VTjUbpx4YiKuMeaiy7Q&s=10",
                description: "Trendy bodycon dress with a stylish fitted silhouette."
            },

            {
                id: 2009,
                name: "Casual Crop Top",
                category: "Tops",
                price: 699,
                oldPrice: 1199,
                rating: "★★★★★",
                reviews: 91,
                image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6L9YtW6Jerwum1Gx6CsPIsZwzf3Ba-0Ox7w42k9JO7g&s=10",
                description: "Comfortable casual crop top perfect for jeans, skirts and everyday wear."
            },

            {
                id: 2010,
                name: "Western Party Wear Dress",
                category: "Party Wear Dresses",
                price: 1899,
                oldPrice: 3099,
                rating: "★★★★★",
                reviews: 145,
                image: "https://i.pinimg.com/736x/43/70/9d/43709d6ea322786111e3f13ed120f5a6.jpg",
                description: "Premium western party wear dress for a glamorous and stylish look."
            }

        ];

 