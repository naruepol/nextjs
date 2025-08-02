import { useState } from 'react';
import ProductManager from '../components/ProductManager';
import Button from '../components/Button';
import styles from '../styles/home.module.css';

export default function Products() {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <div className={styles.main}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Product Management System</h1>
        <div>
          <Button onClick={() => setShowDemo(!showDemo)}>
            {showDemo ? 'Hide Demo' : 'Show API Demo'}
          </Button>
        </div>
      </div>
      
      {showDemo && (
        <div style={{ 
          backgroundColor: '#f5f5f5', 
          padding: '20px', 
          borderRadius: '8px', 
          marginBottom: '20px',
          border: '1px solid #ddd'
        }}>
          <h3>API Endpoints Demo</h3>
          <p>The following API endpoints are available:</p>
          <ul style={{ marginLeft: '20px' }}>
            <li><strong>GET /api/products</strong> - Get all products (supports pagination and search)</li>
            <li><strong>POST /api/products</strong> - Create a new product</li>
            <li><strong>GET /api/products/[id]</strong> - Get a specific product</li>
            <li><strong>PUT /api/products/[id]</strong> - Update a specific product</li>
            <li><strong>DELETE /api/products/[id]</strong> - Delete a specific product</li>
          </ul>
          <p><strong>Example API calls:</strong></p>
          <pre style={{ 
            backgroundColor: '#fff', 
            padding: '10px', 
            borderRadius: '4px',
            fontSize: '12px',
            overflow: 'auto'
          }}>
{`// Get all products
fetch('/api/products')

// Search products
fetch('/api/products?search=iPhone')

// Get paginated results
fetch('/api/products?page=1&limit=5')

// Get specific product
fetch('/api/products/1')

// Create new product
fetch('/api/products', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'New Product',
    description: 'Product description',
    price: 99.99,
    category: 'Electronics',
    stock: 10
  })
})

// Update product
fetch('/api/products/1', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ price: 149.99 })
})

// Delete product
fetch('/api/products/1', { method: 'DELETE' })`}
          </pre>
        </div>
      )}
      
      <ProductManager />
    </div>
  );
}
