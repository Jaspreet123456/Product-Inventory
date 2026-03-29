import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, getProductById, updateProduct } from '../api';
import { Save, AlertCircle, ArrowLeft } from 'lucide-react';

const CATEGORIES = ['Electronics', 'Clothing', 'Food & Beverages', 'Home & Garden', 'Sports', 'Books', 'Toys', 'Health & Beauty', 'Automotive', 'Other'];

const ProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    category: CATEGORIES[0],
    price: '',
    quantity: '',
    description: '',
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isEdit) {
      const fetchProduct = async () => {
        try {
          setLoading(true);
          const res = await getProductById(id);
          const p = res.data.data;
          setFormData({
            name: p.name,
            category: p.category,
            price: p.price,
            quantity: p.quantity,
            description: p.description || '',
          });
        } catch (err) {
          setError('Failed to fetch product details.');
        } finally {
          setLoading(false);
        }
      };
      fetchProduct();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.quantity || !formData.category) {
      setError('Please fill in all required fields.');
      return;
    }
    
    // Convert strings to numbers
    const payload = {
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity)
    };

    try {
      setLoading(true);
      if (isEdit) {
        await updateProduct(id, payload);
      } else {
        await createProduct(payload);
      }
      navigate('/products');
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.errors?.join(', ') || 'Failed to save product');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
          <p className="text-gray-500 text-sm mt-1">{isEdit ? 'Update product details below.' : 'Fill in the information to add a new item to inventory.'}</p>
        </div>
        <button onClick={() => navigate('/products')} className="p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 rounded-full transition-colors flex items-center justify-center">
          <ArrowLeft size={20} />
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl flex items-center gap-2">
          <AlertCircle size={20} /> <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <div className="bg-white shadow-sm border border-gray-200 rounded-2xl overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name *</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required
                className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-shadow outline-none"
                placeholder="e.g. Wireless Noise-Cancelling Headphones"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category *</label>
              <select id="category" name="category" value={formData.category} onChange={handleChange} required
                className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white transition-shadow outline-none">
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price ($) *</label>
              <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} required min="0" step="0.01"
                className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-shadow outline-none"
                placeholder="0.00"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Stock Quantity *</label>
              <input type="number" id="quantity" name="quantity" value={formData.quantity} onChange={handleChange} required min="0" step="1"
                className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-shadow outline-none"
                placeholder="0"
              />
            </div>
            
            <div className="md:col-span-2 space-y-1.5">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
              <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={4}
                className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-shadow outline-none resize-none"
                placeholder="Detail the key features and specifications..."
              />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
            <button type="button" onClick={() => navigate('/products')}
              className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 font-medium transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="px-6 py-2.5 bg-primary-600 border border-transparent text-white rounded-xl hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 flex items-center gap-2 font-medium disabled:opacity-70 transition-colors shadow-sm">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><Save size={18} /> {isEdit ? 'Save Changes' : 'Add Product'}</>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
