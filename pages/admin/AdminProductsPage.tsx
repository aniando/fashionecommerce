import React, { useState, useMemo } from 'react';
import { useProducts } from '../../context/ProductContext';
import { Product } from '../../types';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { formatCurrency } from '../../utils/formatCurrency';

const AdminProductsPage: React.FC = () => {
  const { products, categories, addProduct, updateProduct, deleteProduct, addCategory, deleteCategory } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productForm, setProductForm] = useState<Omit<Product, 'id'>>({ name: '', description: '', price: 0, category: '', imageUrl: '' });
  const [newCategoryName, setNewCategoryName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchQuery) {
      return products;
    }
    return products.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [products, searchQuery]);

  const openModalForNew = () => {
    setEditingProduct(null);
    setProductForm({ name: '', description: '', price: 0, category: categories[0]?.id || '', imageUrl: '' });
    setIsModalOpen(true);
  };
  
  const openModalForEdit = (product: Product) => {
    setEditingProduct(product);
    setProductForm(product);
    setIsModalOpen(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProductForm(prev => ({ ...prev, [name]: name === 'price' ? parseFloat(value) : value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.category) {
        alert("Please select a category.");
        return;
    }
    if (editingProduct) {
      updateProduct({ ...editingProduct, ...productForm });
    } else {
      addProduct(productForm);
    }
    setIsModalOpen(false);
  };

  const handleAddCategory = () => {
    if (newCategoryName.trim()) {
        addCategory({ name: newCategoryName.trim() });
        setNewCategoryName('');
    }
  }

  return (
    <div className="container mx-auto">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Manage Products</h1>
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search by product name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full max-w-xs p-2 border rounded-md"
          />
          <Button onClick={openModalForNew}>Add New Product</Button>
        </div>
      </div>
      
      {/* Category Management */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Manage Categories</h2>
        <div className="flex items-center gap-4 mb-4">
            <input 
                type="text" 
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="New category name"
                className="flex-grow p-2 border rounded-md"
            />
            <Button onClick={handleAddCategory}>Add Category</Button>
        </div>
        <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
                <div key={cat.id} className="flex items-center bg-gray-200 rounded-full px-3 py-1 text-sm">
                    {cat.name}
                    <button onClick={() => deleteCategory(cat.id)} className="ml-2 text-red-500 hover:text-red-700 font-bold">&times;</button>
                </div>
            ))}
        </div>
      </div>
      
      {/* Product Table */}
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Price</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(product => (
              <tr key={product.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{product.name}</td>
                <td className="p-3 capitalize">{product.category}</td>
                <td className="p-3">{formatCurrency(product.price)}</td>
                <td className="p-3">
                  <button onClick={() => openModalForEdit(product)} className="text-blue-600 hover:underline mr-4">Edit</button>
                  <button onClick={() => deleteProduct(product.id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingProduct ? 'Edit Product' : 'Add Product'}>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <input type="text" name="name" value={productForm.name} onChange={handleFormChange} placeholder="Product Name" required className="w-full p-2 border rounded-md"/>
          <textarea name="description" value={productForm.description} onChange={handleFormChange} placeholder="Description" required className="w-full p-2 border rounded-md"></textarea>
          <input type="number" name="price" value={productForm.price} onChange={handleFormChange} placeholder="Price" step="0.01" required className="w-full p-2 border rounded-md"/>
          <select name="category" value={productForm.category} onChange={handleFormChange} required className="w-full p-2 border rounded-md">
            <option value="" disabled>Select a category</option>
            {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
          </select>
          <input type="text" name="imageUrl" value={productForm.imageUrl} onChange={handleFormChange} placeholder="Image URL" required className="w-full p-2 border rounded-md"/>
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editingProduct ? 'Update Product' : 'Add Product'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AdminProductsPage;