import mongoose from 'mongoose';

const reviewSchema = mongoose.Schema({
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
}, {
    timestamps: true,
});

const colorSchema = mongoose.Schema({
    name: { type: String, required: true },
    hex: { type: String, required: true },
});

const productSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    name: { type: String, required: true },
    slug: { type: String, required: true }, // URL friendly name
    image: { type: String, required: true }, // Main thumbnail
    images: [{ type: String }], // Gallery images
    brand: { type: String, required: true },
    category: { type: String, required: true },
    subcategory: { type: String, required: true },
    description: { type: String, required: true },
    features: [{ type: String }], // Bullet points

    // Pricing & Inventory
    price: { type: Number, required: true, default: 0 },
    originalPrice: { type: Number, required: true, default: 0 },
    discount: { type: Number, required: true, default: 0 },
    countInStock: { type: Number, required: true, default: 0 },
    sold: { type: Number, required: true, default: 0 },

    // Variations
    sizes: [{ type: String }],
    colors: [colorSchema],

    // Stats & Flags
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 },
    reviews: [reviewSchema],

    trending: { type: Boolean, default: false },
    newArrival: { type: Boolean, default: false },
    bestSeller: { type: Boolean, default: false },
}, {
    timestamps: true,
});

const Product = mongoose.model('Product', productSchema);
export default Product;
