// Mock Database for in-memory operations if MongoDB is not available

export const mockDb = {
  users: [
    {
      _id: 'user_admin_123',
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123', // in real life hashed, but in mock we can compare directly
      role: 'admin',
      isVerified: true,
      wishlist: [],
      addresses: []
    },
    {
      _id: 'user_customer_456',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
      role: 'customer',
      isVerified: true,
      wishlist: [],
      addresses: [
        {
          _id: 'addr_1',
          street: '123 Fashion Blvd',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
          phone: '1234567890',
          isDefault: true
        }
      ]
    }
  ],
  banners: [
    {
      _id: 'banner_1',
      title: 'SUMMER VIBES',
      subtitle: 'Get up to 50% off on all summer wear collections.',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop',
      link: '/shop?category=Summer Wear',
      isActive: true
    },
    {
      _id: 'banner_2',
      title: 'STREETWEAR LOOKS',
      subtitle: 'Discover trending casual jackets & tees.',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop',
      link: '/shop?category=Casual Wear',
      isActive: true
    },
    {
      _id: 'banner_3',
      title: 'ELEGANT WINTERS',
      subtitle: 'Classic wool overcoats & cozy knits.',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop',
      link: '/shop?category=Winter Wear',
      isActive: true
    }
  ],
  coupons: [
    {
      _id: 'coupon_1',
      code: 'WELCOME10',
      discount: 10,
      expiryDate: new Date('2030-01-01'),
      isActive: true
    },
    {
      _id: 'coupon_2',
      code: 'SUMMER20',
      discount: 20,
      expiryDate: new Date('2030-01-01'),
      isActive: true
    },
    {
      _id: 'coupon_3',
      code: 'VIP50',
      discount: 50,
      expiryDate: new Date('2030-01-01'),
      isActive: true
    }
  ],
  products: [
    {
      _id: 'prod_1',
      title: 'Premium Denim Jacket',
      description: 'A timeless denim jacket made from 100% organic cotton. Features classic button closures, adjustable waist tabs, and premium stitching details. Perfect for layering in any season.',
      price: 89.99,
      discountPrice: 79.99,
      category: 'Casual Wear',
      gender: 'Men',
      brand: 'Zara',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Blue', 'Black'],
      stock: 25,
      images: [
        'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 4.8,
      numOfReviews: 1,
      featured: true,
      bestSeller: true
    },
    {
      _id: 'prod_2',
      title: 'Floral Summer Dress',
      description: 'Lightweight and airy floral dress with a flattering A-line silhouette, adjustable spaghetti straps, and a delicate tie-back design. Made for sunny days and weekend getaways.',
      price: 59.99,
      discountPrice: 49.99,
      category: 'Summer Wear',
      gender: 'Women',
      brand: 'H&M',
      sizes: ['XS', 'S', 'M', 'L'],
      colors: ['Yellow', 'White', 'Pink'],
      stock: 15,
      images: [
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1612336307429-8a898d10e223?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 4,
      numOfReviews: 1,
      featured: true,
      bestSeller: false
    },
    {
      _id: 'prod_3',
      title: 'Slim Fit Cotton Chinos',
      description: 'Chino pants crafted in lightweight stretch cotton twill. Flat-front design with a zip fly, side slant pockets, and button-through welt pockets at the back.',
      price: 49.99,
      discountPrice: 0,
      category: 'Casual Wear',
      gender: 'Men',
      brand: 'Ajio',
      sizes: ['M', 'L', 'XL'],
      colors: ['Beige', 'Khaki', 'Navy'],
      stock: 30,
      images: [
        'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 0,
      numOfReviews: 0,
      featured: false,
      bestSeller: true
    },
    {
      _id: 'prod_4',
      title: 'Wool Mix Double-Breasted Overcoat',
      description: 'Elegant double-breasted overcoat containing recycled wool. Broad notched lapels, side welt pockets, and a vent at the back hem.',
      price: 189.99,
      discountPrice: 159.99,
      category: 'Winter Wear',
      gender: 'Men',
      brand: 'Zara',
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      colors: ['Charcoal', 'Camel'],
      stock: 8,
      images: [
        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 0,
      numOfReviews: 0,
      featured: true,
      bestSeller: false
    },
    {
      _id: 'prod_5',
      title: 'Athletic Training Hoody',
      description: 'Dry-fit running and training hoodie with thermal microfleece lining, thumbhole cuffs, and a secure zippered utility sleeve pocket.',
      price: 65.00,
      discountPrice: 55.00,
      category: 'Sports Wear',
      gender: 'Women',
      brand: 'Nike',
      sizes: ['S', 'M', 'L'],
      colors: ['Grey', 'Black', 'Purple'],
      stock: 40,
      images: [
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 0,
      numOfReviews: 0,
      featured: false,
      bestSeller: true
    },
    {
      _id: 'prod_6',
      title: 'Boys Premium Knit Sweater',
      description: 'Soft combed cotton knit sweater for boys. Features crew neck, rib-knit trims, and an embroidered chest patch.',
      price: 34.99,
      discountPrice: 0,
      category: 'Boys Clothing',
      gender: 'Kids',
      brand: 'H&M',
      sizes: ['XS', 'S', 'M'],
      colors: ['Navy', 'Red'],
      stock: 20,
      images: [
        'https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 0,
      numOfReviews: 0,
      featured: false,
      bestSeller: false
    },
    {
      _id: 'prod_7',
      title: 'Girls Silk Lehenga Choli',
      description: 'Beautiful ethnic wear lehenga and choli set with fine gold embroidery and a soft organza dupatta. Breathable lining inside.',
      price: 99.99,
      discountPrice: 89.99,
      category: 'Ethnic Wear',
      gender: 'Kids',
      brand: 'Myntra',
      sizes: ['S', 'M', 'L'],
      colors: ['Pink', 'Yellow'],
      stock: 12,
      images: [
        'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 0,
      numOfReviews: 0,
      featured: true,
      bestSeller: false
    },
    {
      _id: 'prod_8',
      title: 'Elegant Formal Linen Shirt',
      description: 'Breathable lightweight linen shirt tailored with a classic collar, double-button cuffs, and a curved shirt hem.',
      price: 55.00,
      discountPrice: 45.00,
      category: 'Formal Wear',
      gender: 'Men',
      brand: 'Zara',
      sizes: ['M', 'L', 'XL'],
      colors: ['White', 'Light Blue'],
      stock: 22,
      images: [
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 0,
      numOfReviews: 0,
      featured: true,
      bestSeller: true
    },
    {
      _id: 'prod_9',
      title: 'Women Knit Wool Cardigan',
      description: 'Comfy chunky-knit cardigan made from premium mohair-wool blend, featuring large tortoise shell buttons and drops shoulders.',
      price: 79.99,
      discountPrice: 0,
      category: 'Winter Wear',
      gender: 'Women',
      brand: 'Ajio',
      sizes: ['S', 'M', 'L'],
      colors: ['Cream', 'Grey'],
      stock: 18,
      images: [
        'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 0,
      numOfReviews: 0,
      featured: false,
      bestSeller: false
    },
    {
      _id: 'prod_10',
      title: 'Men Active Sport Trousers',
      description: 'Water-resistant, stretch fabric active joggers with zipper side pockets and reflective strip details for outdoor running.',
      price: 70.00,
      discountPrice: 59.99,
      category: 'Sports Wear',
      gender: 'Men',
      brand: 'Nike',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['Black', 'Olive'],
      stock: 25,
      images: [
        'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop'
      ],
      ratings: 0,
      numOfReviews: 0,
      featured: false,
      bestSeller: true
    }
  ],
  reviews: [
    {
      _id: 'rev_1',
      user: 'user_customer_456',
      userName: 'John Doe',
      product: 'prod_1',
      rating: 5,
      comment: 'Absolutely love this denim jacket! Fits perfectly and fabric feels solid and heavy.',
      createdAt: new Date()
    },
    {
      _id: 'rev_2',
      user: 'user_customer_456',
      userName: 'John Doe',
      product: 'prod_2',
      rating: 4,
      comment: 'Beautiful floral dress. The color is bright and perfect for spring/summer days.',
      createdAt: new Date()
    }
  ],
  orders: []
};
