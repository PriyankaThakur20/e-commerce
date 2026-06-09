import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Coupon from '../models/Coupon.js';
import Banner from '../models/Banner.js';
import Review from '../models/Review.js';
import Order from '../models/Order.js';
import connectDB from '../config/db.js';

dotenv.config();
connectDB();

const users = [
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
    isVerified: true,
  },
  {
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
    role: 'customer',
    isVerified: true,
    addresses: [
      {
        street: '123 Fashion Blvd',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA',
        phone: '1234567890',
        isDefault: true,
      },
    ],
  },
];

const banners = [
  {
    title: 'SUMMER VIBES',
    subtitle: 'Get up to 50% off on all summer wear collections.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop',
    link: '/shop?category=Summer Wear',
    isActive: true,
  },
  {
    title: 'STREETWEAR LOOKS',
    subtitle: 'Discover trending casual jackets & tees.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop',
    link: '/shop?category=Casual Wear',
    isActive: true,
  },
  {
    title: 'ELEGANT WINTERS',
    subtitle: 'Classic wool overcoats & cozy knits.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop',
    link: '/shop?category=Winter Wear',
    isActive: true,
  },
];

const coupons = [
  { code: 'WELCOME10', discount: 10, expiryDate: new Date('2030-01-01'), isActive: true },
  { code: 'SUMMER20',  discount: 20, expiryDate: new Date('2030-01-01'), isActive: true },
  { code: 'VIP50',     discount: 50, expiryDate: new Date('2030-01-01'), isActive: true },
];

const products = [
  {
    title: 'Premium Denim Jacket',
    description: 'A timeless denim jacket made from 100% organic cotton. Features classic button closures, adjustable waist tabs, and premium stitching details. Perfect for layering in any season.',
    price: 89.99, discountPrice: 79.99,
    category: 'Casual Wear', gender: 'Men', brand: 'Zara',
    sizes: ['S', 'M', 'L', 'XL'], colors: ['Blue', 'Black'], stock: 25,
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: true,
  },
  {
    title: 'Floral Summer Dress',
    description: 'Lightweight and airy floral dress with a flattering A-line silhouette, adjustable spaghetti straps, and a delicate tie-back design. Made for sunny days and weekend getaways.',
    price: 59.99, discountPrice: 49.99,
    category: 'Summer Wear', gender: 'Women', brand: 'H&M',
    sizes: ['XS', 'S', 'M', 'L'], colors: ['Yellow', 'White', 'Pink'], stock: 15,
    images: [
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1612336307429-8a898d10e223?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: false,
  },
  {
    title: 'Slim Fit Cotton Chinos',
    description: 'Chino pants crafted in lightweight stretch cotton twill. Flat-front design with a zip fly, side slant pockets, and button-through welt pockets at the back.',
    price: 49.99, discountPrice: 0,
    category: 'Casual Wear', gender: 'Men', brand: 'Ajio',
    sizes: ['M', 'L', 'XL'], colors: ['Beige', 'Khaki', 'Navy'], stock: 30,
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1624378441864-6eda7eba3b35?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: true,
  },
  {
    title: 'Wool Mix Double-Breasted Overcoat',
    description: 'Elegant double-breasted overcoat containing recycled wool. Broad notched lapels, side welt pockets, and a vent at the back hem.',
    price: 189.99, discountPrice: 159.99,
    category: 'Winter Wear', gender: 'Men', brand: 'Zara',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Charcoal', 'Camel'], stock: 8,
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: false,
  },
  {
    title: 'Athletic Training Hoodie',
    description: 'Dry-fit running and training hoodie with thermal microfleece lining, thumbhole cuffs, and a secure zippered utility sleeve pocket.',
    price: 65.00, discountPrice: 55.00,
    category: 'Sports Wear', gender: 'Women', brand: 'Nike',
    sizes: ['S', 'M', 'L'], colors: ['Grey', 'Black', 'Purple'], stock: 40,
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1584735175315-9d5df23860e6?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: true,
  },
  {
    title: 'Elegant Formal Linen Shirt',
    description: 'Breathable lightweight linen shirt tailored with a classic collar, double-button cuffs, and a curved shirt hem.',
    price: 55.00, discountPrice: 45.00,
    category: 'Formal Wear', gender: 'Men', brand: 'Zara',
    sizes: ['M', 'L', 'XL'], colors: ['White', 'Light Blue'], stock: 22,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: true,
  },
  {
    title: 'Women Knit Wool Cardigan',
    description: 'Comfy chunky-knit cardigan made from premium mohair-wool blend, featuring large tortoise shell buttons and drop shoulders.',
    price: 79.99, discountPrice: 0,
    category: 'Winter Wear', gender: 'Women', brand: 'Ajio',
    sizes: ['S', 'M', 'L'], colors: ['Cream', 'Grey'], stock: 18,
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: false,
  },
  {
    title: 'Men Active Sport Trousers',
    description: 'Water-resistant, stretch fabric active joggers with zipper side pockets and reflective strip details for outdoor running.',
    price: 70.00, discountPrice: 59.99,
    category: 'Sports Wear', gender: 'Men', brand: 'Nike',
    sizes: ['S', 'M', 'L', 'XL'], colors: ['Black', 'Olive'], stock: 25,
    images: [
      'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580902394724-b08ff5b2df7e?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: true,
  },
  {
    title: 'Women Off-Shoulder Maxi Dress',
    description: 'Elegant off-shoulder maxi dress in breathable rayon fabric. Side slit detail, elasticated neckline, and a flowing hem. Ideal for beach evenings and resort wear.',
    price: 74.99, discountPrice: 64.99,
    category: 'Summer Wear', gender: 'Women', brand: 'Myntra',
    sizes: ['XS', 'S', 'M', 'L'], colors: ['White', 'Coral', 'Teal'], stock: 20,
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: true,
  },
  {
    title: 'Classic Oxford Button-Down',
    description: 'Heritage Oxford cloth button-down shirt with a structured collar, box pleat back, and a barrel cuff. A wardrobe staple for smart-casual occasions.',
    price: 62.00, discountPrice: 0,
    category: 'Formal Wear', gender: 'Men', brand: 'H&M',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['Blue', 'White', 'Pink'], stock: 35,
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: false,
  },
  {
    title: 'Women High-Waist Yoga Leggings',
    description: 'Four-way stretch performance leggings with moisture-wicking fabric, a wide supportive waistband, and hidden side pocket.',
    price: 45.00, discountPrice: 38.00,
    category: 'Sports Wear', gender: 'Women', brand: 'Nike',
    sizes: ['XS', 'S', 'M', 'L'], colors: ['Black', 'Navy', 'Burgundy'], stock: 50,
    images: [
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: true,
  },
  {
    title: 'Embroidered Ethnic Kurta Set',
    description: 'Handcrafted ethnic kurta with intricate thread embroidery on the neckline and cuffs. Comes with matching straight-cut pants and a printed dupatta.',
    price: 85.00, discountPrice: 72.00,
    category: 'Ethnic Wear', gender: 'Women', brand: 'Myntra',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Maroon', 'Teal', 'Mustard'], stock: 14,
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: false,
  },
  {
    title: 'Men Graphic Print Tee',
    description: 'Premium cotton jersey graphic tee with a bold artist-collaboration print. Relaxed fit, crew neck, and drop shoulders for a streetwear edge.',
    price: 32.00, discountPrice: 28.00,
    category: 'Casual Wear', gender: 'Men', brand: 'H&M',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'], colors: ['White', 'Black', 'Grey'], stock: 60,
    images: [
      'https://images.unsplash.com/photo-1527719327859-c6ce80353573?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: true,
  },
  {
    title: 'Structured Blazer Jacket',
    description: 'Single-breasted tailored blazer in premium stretch fabric. Notch lapel, two-button closure, and a single back vent. Effortlessly transitions from office to evening.',
    price: 129.99, discountPrice: 109.99,
    category: 'Formal Wear', gender: 'Women', brand: 'Zara',
    sizes: ['XS', 'S', 'M', 'L'], colors: ['Black', 'Ivory', 'Navy'], stock: 10,
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4b4a5e?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: false,
  },
  {
    title: 'Kids Colorblock Puffer Jacket',
    description: 'Warm and lightweight kids puffer jacket with a high-shine colorblock design, snap button closure, and two hand-warmer pockets. Water-resistant shell.',
    price: 55.00, discountPrice: 45.00,
    category: 'Kids Clothing', gender: 'Kids', brand: 'H&M',
    sizes: ['XS', 'S', 'M'], colors: ['Blue', 'Red', 'Yellow'], stock: 28,
    images: [
      'https://images.unsplash.com/photo-1522771930-78848d9293e8?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: false,
  },
  {
    title: 'Relaxed Linen Trousers',
    description: 'Breezy wide-leg linen trousers with an elasticated waistband, front darts, and side in-seam pockets. A summer must-have for effortless style.',
    price: 58.00, discountPrice: 0,
    category: 'Summer Wear', gender: 'Women', brand: 'Ajio',
    sizes: ['XS', 'S', 'M', 'L', 'XL'], colors: ['Sand', 'White', 'Olive'], stock: 33,
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: false,
  },
  {
    title: 'Men Quilted Winter Parka',
    description: 'Heavy-duty quilted parka with faux-fur detachable hood, multiple inner and outer pockets, and a heat-sealed baffle construction for maximum warmth.',
    price: 219.99, discountPrice: 189.99,
    category: 'Winter Wear', gender: 'Men', brand: 'Nike',
    sizes: ['M', 'L', 'XL', 'XXL'], colors: ['Black', 'Forest Green', 'Navy'], stock: 12,
    images: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: true,
  },
  {
    title: 'Girls Silk Lehenga Choli',
    description: 'Beautiful ethnic wear lehenga and choli set with fine gold embroidery and a soft organza dupatta. Breathable lining inside.',
    price: 99.99, discountPrice: 89.99,
    category: 'Ethnic Wear', gender: 'Kids', brand: 'Myntra',
    sizes: ['S', 'M', 'L'], colors: ['Pink', 'Yellow'], stock: 12,
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true, bestSeller: false,
  },
  {
    title: 'Women Silk Wrap Blouse',
    description: 'Luxurious bias-cut wrap blouse in fluid satin-finish fabric. V-neckline, self-tie waist sash, and flutter sleeves for an elegant look.',
    price: 68.00, discountPrice: 58.00,
    category: 'Formal Wear', gender: 'Women', brand: 'Zara',
    sizes: ['XS', 'S', 'M', 'L'], colors: ['Ivory', 'Dusty Rose', 'Cobalt'], stock: 18,
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485518882345-15568b007407?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: false,
  },
  {
    title: 'Boys Premium Knit Sweater',
    description: 'Soft combed cotton knit sweater for boys. Features crew neck, rib-knit trims, and an embroidered chest patch.',
    price: 34.99, discountPrice: 0,
    category: 'Boys Clothing', gender: 'Kids', brand: 'H&M',
    sizes: ['XS', 'S', 'M'], colors: ['Navy', 'Red'], stock: 20,
    images: [
      'https://images.unsplash.com/photo-1622296089863-eb7fc530daa8?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false, bestSeller: false,
  },
];

const seedData = async () => {
  try {
    await User.deleteMany();
    await Product.deleteMany();
    await Coupon.deleteMany();
    await Banner.deleteMany();
    await Review.deleteMany();
    await Order.deleteMany();

    console.log('✅ Database cleared.');

    const createdUsers    = await User.insertMany(users);
    console.log(`✅ ${createdUsers.length} users seeded.`);

    const createdBanners  = await Banner.insertMany(banners);
    console.log(`✅ ${createdBanners.length} banners seeded.`);

    const createdCoupons  = await Coupon.insertMany(coupons);
    console.log(`✅ ${createdCoupons.length} coupons seeded.`);

    const createdProducts = await Product.insertMany(products);
    console.log(`✅ ${createdProducts.length} products seeded.`);

    // Add sample reviews
    const customer = createdUsers.find((u) => u.role === 'customer');
    if (customer && createdProducts.length > 0) {
      const reviews = [
        {
          user: customer._id, userName: customer.name,
          product: createdProducts[0]._id, rating: 5,
          comment: 'Absolutely love this denim jacket! Fits perfectly and fabric feels solid and heavy.',
        },
        {
          user: customer._id, userName: customer.name,
          product: createdProducts[1]._id, rating: 4,
          comment: 'Beautiful floral dress. The color is bright and perfect for spring/summer days.',
        },
        {
          user: customer._id, userName: customer.name,
          product: createdProducts[5]._id, rating: 5,
          comment: 'The linen shirt is incredibly breathable and looks very sharp!',
        },
      ];
      for (const r of reviews) {
        const rev = new Review(r);
        await rev.save();
      }
      console.log(`✅ ${reviews.length} reviews seeded.`);
    }

    console.log('\n🎉 Database Seeding Completed Successfully!');
    console.log('   Admin login: admin@example.com / password123');
    process.exit(0);
  } catch (error) {
    console.error(`❌ Seeding Failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
