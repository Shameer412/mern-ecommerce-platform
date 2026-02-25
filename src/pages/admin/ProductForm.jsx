import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import { ArrowLeft, Upload, X, Plus } from 'lucide-react';
import { toast } from 'sonner';

const ProductForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, addProduct, updateProduct } = useAdmin();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Men',
        subcategory: '',
        description: '',
        images: [],
        sizes: [],
        colors: [],
        inStock: true
    });

    const [imageUrl, setImageUrl] = useState('');

    useEffect(() => {
        if (isEditMode) {
            const product = products.find(p => p.id === parseInt(id));
            if (product) {
                setFormData(product);
            } else {
                toast.error('Product not found');
                navigate('/admin/products');
            }
        }
    }, [id, products, navigate, isEditMode]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleAddImage = () => {
        if (!imageUrl) return;
        setFormData(prev => ({ ...prev, images: [...prev.images, imageUrl] }));
        setImageUrl('');
    };

    const removeImage = (index) => {
        setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic validation
        if (!formData.name || !formData.price || formData.images.length === 0) {
            toast.error('Please fill in all required fields and add at least one image.');
            return;
        }

        if (isEditMode) {
            updateProduct({ ...formData, price: Number(formData.price) });
        } else {
            addProduct({ ...formData, id: Date.now(), price: Number(formData.price), sold: 0, rating: 0, reviews: 0 });
        }
        navigate('/admin/products');
    };

    return (
        <div className="max-w-4xl mx-auto animate-fade-in-up">
            <button onClick={() => navigate('/admin/products')} className="flex items-center gap-2 text-gray-500 hover:text-black mb-6">
                <ArrowLeft size={18} />
                Back to Products
            </button>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-gray-100">
                    <h1 className="text-2xl font-bold">{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
                    <p className="text-gray-500 mt-1">Fill in the details to create a new product listing.</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-8">
                    {/* Basic Info */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Basic Information</h3>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium mb-1">Product Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                    placeholder="e.g. Premium Leather Jacket"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Slug (URL)</label>
                                <input
                                    type="text"
                                    name="slug"
                                    value={formData.slug || ''}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none text-gray-500"
                                    placeholder="auto-generated"
                                />
                            </div>
                             <div>
                                <label className="block text-sm font-medium mb-1">Brand</label>
                                <input
                                    type="text"
                                    name="brand"
                                    value={formData.brand || ''}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                    placeholder="e.g. Urban Edge"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Category</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                >
                                    <option>Men</option>
                                    <option>Women</option>
                                    <option>Kids</option>
                                    <option>Shoes</option>
                                    <option>Accessories</option>
                                </select>
                            </div>
                             <div>
                                <label className="block text-sm font-medium mb-1">Subcategory</label>
                                <input
                                    type="text"
                                    name="subcategory"
                                    value={formData.subcategory || ''}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                    placeholder="e.g. Jackets"
                                />
                            </div>
                        </div>

                         <div className="grid grid-cols-3 gap-6">
                             <div>
                                <label className="block text-sm font-medium mb-1">Price (₹)</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                    placeholder="0.00"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Original Price (₹)</label>
                                <input
                                    type="number"
                                    name="originalPrice"
                                    value={formData.originalPrice || ''}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                    placeholder="Optional"
                                />
                            </div>
                             <div>
                                <label className="block text-sm font-medium mb-1">Stock Count</label>
                                <input
                                    type="number"
                                    name="countInStock"
                                    value={formData.countInStock || ''}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                    placeholder="100"
                                />
                            </div>
                         </div>

                         <div>
                            <label className="block text-sm font-medium mb-1">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                placeholder="Product description..."
                            />
                        </div>
                    </div>

                    {/* Features & Attributes */}
                     <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Attributes</h3>
                        <div className="grid grid-cols-2 gap-6">
                             <div>
                                <label className="block text-sm font-medium mb-1">Features (Comma separated)</label>
                                <textarea
                                    name="features"
                                    value={Array.isArray(formData.features) ? formData.features.join(', ') : formData.features || ''}
                                    onChange={(e) => setFormData({...formData, features: e.target.value.split(',').map(s => s.trim())})}
                                    rows={3}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                    placeholder="100% Cotton, Slim Fit..."
                                />
                            </div>
                             <div>
                                <label className="block text-sm font-medium mb-1">Sizes (Comma separated)</label>
                                <input
                                    type="text"
                                    name="sizes"
                                    value={Array.isArray(formData.sizes) ? formData.sizes.join(', ') : formData.sizes || ''}
                                    onChange={(e) => setFormData({...formData, sizes: e.target.value.split(',').map(s => s.trim())})}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                    placeholder="S, M, L, XL"
                                />
                            </div>
                        </div>

                         {/* Colors */}
                         <div>
                             <label className="block text-sm font-medium mb-2">Colors & Hex Codes</label>
                             <div className="flex gap-2 mb-2">
                                <input id="colorName" type="text" placeholder="Name (e.g. Red)" className="px-3 py-2 border rounded-md text-sm" />
                                <input id="colorHex" type="text" placeholder="#FF0000" className="px-3 py-2 border rounded-md text-sm" />
                                <button type="button" onClick={() => {
                                    const name = document.getElementById('colorName').value;
                                    const hex = document.getElementById('colorHex').value;
                                    if(name && hex) {
                                        setFormData(prev => ({...prev, colors: [...(prev.colors || []), { name, hex }]}));
                                        document.getElementById('colorName').value = '';
                                        document.getElementById('colorHex').value = '';
                                    }
                                }} className="bg-black text-white px-3 py-2 rounded-md text-sm">Add</button>
                             </div>
                             <div className="flex flex-wrap gap-2">
                                 {formData.colors?.map((c, i) => (
                                     <span key={i} className="px-2 py-1 bg-gray-100 rounded-md text-xs flex items-center gap-2 border">
                                         <span className="w-3 h-3 rounded-full border border-gray-300" style={{backgroundColor: c.hex}}></span>
                                         {c.name}
                                         <button type="button" onClick={() => setFormData(prev => ({...prev, colors: prev.colors.filter((_, idx) => idx !== i)}))} className="text-red-500 hover:text-red-700"><X size={12}/></button>
                                     </span>
                                 ))}
                             </div>
                         </div>
                     </div>

                     {/* Flags */}
                     <div className="flex gap-6 p-4 bg-gray-50 rounded-xl">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" name="inStock" checked={formData.countInStock > 0} disabled className="w-4 h-4" />
                            <span className="text-sm font-medium">In Stock (Auto)</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" name="trending" checked={formData.trending || false} onChange={handleChange} className="w-4 h-4 accent-black" />
                            <span className="text-sm font-medium">Trending</span>
                        </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" name="newArrival" checked={formData.newArrival || false} onChange={handleChange} className="w-4 h-4 accent-black" />
                            <span className="text-sm font-medium">New Arrival</span>
                        </label>
                         <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" name="bestSeller" checked={formData.bestSeller || false} onChange={handleChange} className="w-4 h-4 accent-black" />
                            <span className="text-sm font-medium">Best Seller</span>
                        </label>
                     </div>

                    {/* Images */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Product Images</h3>
                        <div className="flex gap-4">
                            <input
                                type="text"
                                value={imageUrl}
                                onChange={(e) => setImageUrl(e.target.value)}
                                className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                placeholder="Paste Image URL"
                            />
                            <button type="button" onClick={handleAddImage} className="bg-gray-100 px-4 py-2 rounded-lg font-medium hover:bg-gray-200">
                                <Plus size={20} />
                            </button>
                        </div>
                        <div className="flex gap-4 overflow-x-auto py-2">
                            {formData.images.map((img, index) => (
                                <div key={index} className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200 shrink-0 group">
                                    <img src={img} alt="Preview" className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute top-1 right-1 bg-white p-1 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={14} />
                                    </button>
                                </div>
                            ))}
                            {formData.images.length === 0 && (
                                <div className="w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400">
                                    <Upload size={24} />
                                    <span className="text-xs mt-1">No images</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="flex justify-end gap-4 pt-4 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={() => navigate('/admin/products')}
                            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2 bg-black text-white rounded-lg hover:bg-gray-800 font-medium"
                        >
                            {isEditMode ? 'Update Product' : 'Create Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProductForm;
