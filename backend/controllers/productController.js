const Product = require('../models/Product');

// @desc    Fetch all products with filtering, search, sorting & pagination
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const {
      category,
      keyword,
      isFlashSale,
      isBestSeller,
      isNewProduct,
      sort,
      page = 1,
      limit = 20,
    } = req.query;

    const query = {};

    // Filter by Category
    if (category && category !== 'all') {
      query.category = category.toLowerCase();
    }

    // Filter by Flash Sale
    if (isFlashSale === 'true') {
      query.isFlashSale = true;
    }

    // Filter by Best Seller
    if (isBestSeller === 'true') {
      query.isBestSeller = true;
    }

    // Filter by New Product
    if (isNewProduct === 'true') {
      query.isNewProduct = true;
    }

    // Search by Keyword in Name or Description
    if (keyword) {
      query.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { category: { $regex: keyword, $options: 'i' } },
      ];
    }

    // Sort order
    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') {
      sortOption = { price: 1 };
    } else if (sort === 'price_desc') {
      sortOption = { price: -1 };
    } else if (sort === 'rating') {
      sortOption = { rating: -1 };
    } else if (sort === 'popular') {
      sortOption = { reviewsCount: -1 };
    }

    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 20;
    const skip = (pageNum - 1) * limitNum;

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Fetch single product by MongoDB ID or custom productId (e.g. 'aylle-01')
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    let product;
    // Check if valid 24-character ObjectId or custom productId slug
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(id);
    } else {
      product = await Product.findOne({ productId: id });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      category,
      price,
      originalPrice,
      discount,
      rating,
      reviewsCount,
      isBestSeller,
      isNewProduct,
      isFlashSale,
      image,
      secondaryImage,
      description,
      shades,
      features,
      stock,
      productId,
    } = req.body;

    if (!name || !category || price === undefined || !image || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required product fields (name, category, price, image, description)',
      });
    }

    // Auto-generate productId slug if not provided
    const customId =
      productId ||
      `aylle-${Date.now().toString().slice(-4)}${Math.floor(10 + Math.random() * 90)}`;

    const product = await Product.create({
      productId: customId,
      name,
      category: category.toLowerCase(),
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : Number(price),
      discount: discount || '',
      rating: rating ? Number(rating) : 4.8,
      reviewsCount: reviewsCount ? Number(reviewsCount) : 0,
      isBestSeller: Boolean(isBestSeller),
      isNewProduct: Boolean(isNewProduct),
      isFlashSale: Boolean(isFlashSale),
      image,
      secondaryImage: secondaryImage || '',
      description,
      shades: Array.isArray(shades) ? shades : [],
      features: Array.isArray(features) ? features : [],
      stock: stock !== undefined ? Number(stock) : 100,
      inStock: stock !== undefined ? Number(stock) > 0 : true,
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update an existing product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    let product;
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(id);
    } else {
      product = await Product.findOne({ productId: id });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    // Update fields
    const allowedFields = [
      'name',
      'category',
      'price',
      'originalPrice',
      'discount',
      'rating',
      'reviewsCount',
      'isBestSeller',
      'isNewProduct',
      'isFlashSale',
      'image',
      'secondaryImage',
      'description',
      'shades',
      'features',
      'stock',
      'inStock',
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        if (field === 'category') {
          product.category = req.body.category.toLowerCase();
        } else {
          product[field] = req.body[field];
        }
      }
    });

    if (product.stock !== undefined) {
      product.inStock = product.stock > 0;
    }

    const updatedProduct = await product.save();

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: updatedProduct,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    let product;
    if (id.match(/^[0-9a-fA-F]{24}$/)) {
      product = await Product.findById(id);
    } else {
      product = await Product.findOne({ productId: id });
    }

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
