import express from 'express';
import cloudinary from '../utils/cloudinary.js';
import Products from '../models/products.js';
import { isAdmin } from '../middleware/auth.js';
import Order from '../models/order.js';

const router = express.Router();

// Created products model
router.post('/', isAdmin, async (req, res) => {
    const { name, brand, desc, price, image } = req.body;
    //console.log("Received product creation request with data:", { name, brand, desc, price, image });

    try { 

        if (image) {
            const uploadRes = await cloudinary.uploader.upload(image, {
                upload_preset: 'onlineShop'
            });
            // console.log(uploadRes.secure_url);
            if (uploadRes) {
                const product = new Products({
                    name,
                    brand,
                    desc,
                    price,
                    image: uploadRes
                })
                const savedProduct = await product.save();
                res.status(201).json(savedProduct);
            }
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
})

// getting the list of products 
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1; // Current page
        const limit = parseInt(req.query.limit) || 4; // Items per page
        const skip = (page - 1) * limit;

        const total = await Products.countDocuments();
        const products = await Products.find()
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });


        res.status(200).send({
            products,
            currentPage: page,
            totalPages: Math.ceil(total / limit),
            totalItems: total,
        })
    } catch (error) {
        console.log(error)
        res.status(500).send(error)
    }
})

router.get('/all', isAdmin, async (req, res) => {
    try {
        const products = await Products.find().sort({ createdAt: -1 });
        res.status(200).send(products)
    } catch (error) {
        console.log(error)
        res.status(500).send(error)
    }
})

// find product using id
router.get('/find/:id', isAdmin, async (req, res) => {
    try {
        const product = await Products.findById(req.params.id)
        res.status(200).send(product)
    } catch (error) {
        console.log(error)
        res.status(500).send(error)
    }
})

// Edit product by id
router.put('/:id', isAdmin, async (req, res) => {

    if (req.body.productImg) {
        try {
            const destroyResponse = await cloudinary.uploader.destroy(
                req.body.product.image.public_id
            );

            if (destroyResponse) {
                const uploadedResponse = await cloudinary.uploader.upload(
                    req.body.productImg,
                    {
                        upload_preset: "onlineShop"
                    }
                );
                if (uploadedResponse) {
                    const updatedProducts = await Products.findByIdAndUpdate(
                        req.params.id,
                        {
                            $set: {
                                ...req.body.product,
                                image: uploadedResponse,
                            },
                        },
                        { new: true, }
                    )
                    res.status(200).send(updatedProducts);
                }
            }
        } catch (error) {
            res.status(500).send(error);
        }
    } else {
        try {
            const updatedProducts = await Products.findByIdAndUpdate(
                req.params.id,
                {
                    $set: req.body.product,

                },
                { new: true, }
            )
            res.status(200).send(updatedProducts);
        } catch (error) {
            res.status(500).send(error)
        }
    }
})

// Delete product by id
router.delete('/:id', isAdmin, async (req, res) => {
    try {
        const product = await Products.findById(req.params.id);
        if (!product) return res.status(404).send("Products Not Found");
        if (product.image.public_id) {
            const destroyResponse = await cloudinary.uploader.destroy(
                product.image.public_id
            );
            if (destroyResponse) {
                const deletedProduct = await Products.findByIdAndDelete(req.params.id);
                res.status(200).send(deletedProduct)

            }
        } else {
            console.log('Action Terminated. Failed to deleted Product image')
        }
    } catch (error) {
        console.log(error)
        res.status(500).send(error)
    }
})

/* =========================
🏆 TOP SELLERS AGGREGATION
========================= */
router.get('/top-sellers', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10; //  Default 10 top sellers

    const topProducts = await Order.aggregate([
      { $unwind: "$products" },
      {
        $group: {
          _id: "$products.description", //  Group by product name (e.g. "iPhone 12")
          totalSold: { $sum: "$products.quantity" },
        },
      },
      { $sort: { totalSold: -1 } },
      { $limit: limit },
      {
        $lookup: {
          from: "products",
          localField: "_id",         // Match the description
          foreignField: "name",      // Product name in DB
          as: "product",
        },
      },
      { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id: "$product._id",            //  Include actual product ID
          name: "$_id",                   // Product name (from orders)
          desc: "$product.desc",          // Product description
          price: "$product.price",        // Product price
          image: {url:"$product.image.url",}, // Product image URL
          totalSold: 1,                   // Total quantity sold
        },
      },
    ]);

    res.status(200).json(topProducts);
  } catch (error) {
    console.error("Error fetching top sellers:", error);
    res.status(500).json({ message: error.message });
  }
});


export default router;

