import asyncHandler from 'express-async-handler';
import Product from '../models/Product.js';

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
    const pageSize = Number(req.query.limit) || 12; // Use limit if provided, otherwise default pagenation
    const page = Number(req.query.pageNumber) || 1;

    const keyword = req.query.keyword
        ? {
            name: {
                $regex: req.query.keyword,
                $options: 'i',
            },
        }
        : {};

    const category = req.query.category
        ? { category: { $regex: req.query.category, $options: 'i' } }
        : {};

    const filters = {};
    if (req.query.trending === 'true') filters.trending = true;
    if (req.query.newArrival === 'true') filters.newArrival = true;
    if (req.query.bestSeller === 'true') filters.bestSeller = true;
    if (req.query.onSale === 'true') filters.discount = { $gt: 0 };
    if (req.query.subcategory) filters.subcategory = { $regex: req.query.subcategory, $options: 'i' };

    const count = await Product.countDocuments({ ...keyword, ...category, ...filters });

    // If limit is specified and no pageNumber, just return the list without pagination metadata wrapper (or keep it consistent)
    // For specific sections like "Trending", we usually just want the array.
    // However, existing frontend might expect an array if it was just returning Product.find({}).
    // The previous implementation was: `const products = await Product.find({}); res.json(products);`
    // So to maintain backward compatibility for simple calls while adding features:

    let query = Product.find({ ...keyword, ...category, ...filters });

    // Sorting
    if (req.query.sort) {
        const sortOrder = req.query.sort === 'lowest' ? { price: 1 }
            : req.query.sort === 'highest' ? { price: -1 }
            : req.query.sort === 'toprated' ? { rating: -1 }
            : { _id: -1 };
        query = query.sort(sortOrder);
    } else {
        query = query.sort({ createdAt: -1 });
    }

    if (req.query.limit) {
        // If strict limit is requested (e.g. for homepage sections), verify if pagination is needed or just limit
        query = query.limit(pageSize);
        const products = await query;
        res.json(products);
    } else {
        // Full pagination
        query = query.limit(pageSize).skip(pageSize * (page - 1));
        const products = await query;
        res.json({ products, page, pages: Math.ceil(count / pageSize) });
    }
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        res.json(product);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await product.deleteOne(); // Use deleteOne() instead of remove()
        res.json({ message: 'Product removed' });
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
    const {
        name,
        slug,
        image,
        images,
        brand,
        category,
        subcategory,
        description,
        features,
        price,
        originalPrice,
        discount,
        countInStock,
        sizes,
        colors,
        trending,
        newArrival,
        bestSeller
    } = req.body;

    const product = new Product({
        user: req.user._id,
        name,
        slug: slug || name?.toLowerCase().replace(/\s+/g, '-') || 'sample-product',
        image: image || '/images/sample.jpg',
        images: images || [],
        brand: brand || 'Sample Brand',
        category: category || 'Sample Category',
        subcategory: subcategory || 'Sample Subcategory',
        description: description || 'Sample Description',
        features: features || [],
        price: price || 0,
        originalPrice: originalPrice || 0,
        discount: discount || 0,
        countInStock: countInStock || 0,
        sizes: sizes || [],
        colors: colors || [],
        trending: trending || false,
        newArrival: newArrival || false,
        bestSeller: bestSeller || false,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
    const {
        name,
        slug,
        image,
        images,
        brand,
        category,
        subcategory,
        description,
        features,
        price,
        originalPrice,
        discount,
        countInStock,
        sizes,
        colors,
        trending,
        newArrival,
        bestSeller
    } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        product.name = name || product.name;
        product.slug = slug || product.slug;
        product.image = image || product.image;
        product.images = images || product.images;
        product.brand = brand || product.brand;
        product.category = category || product.category;
        product.subcategory = subcategory || product.subcategory;
        product.description = description || product.description;
        product.features = features || product.features;
        product.price = price || product.price;
        product.originalPrice = originalPrice !== undefined ? originalPrice : product.originalPrice;
        product.discount = discount !== undefined ? discount : product.discount;
        product.countInStock = countInStock !== undefined ? countInStock : product.countInStock;
        product.sizes = sizes || product.sizes;
        product.colors = colors || product.colors;
        product.trending = trending !== undefined ? trending : product.trending;
        product.newArrival = newArrival !== undefined ? newArrival : product.newArrival;
        product.bestSeller = bestSeller !== undefined ? bestSeller : product.bestSeller;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404);
        throw new Error('Product not found');
    }
});

export { getProducts, getProductById, deleteProduct, createProduct, updateProduct };
