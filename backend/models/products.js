
import mongoose from 'mongoose';

const productsSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        brand: { type: String, required: true },
        desc: { type: String, required: true },
        price: { type: Number, required: true },
        image: { type: Object, required: true },
    },
    {
        timestamps: true,
    }
)

const Products = mongoose.model('Product', productsSchema);

export default Products;
