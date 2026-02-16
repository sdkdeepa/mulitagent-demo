import { AgentState } from '@/types/agentTypes';

export const INITIAL_AGENTS: AgentState[] = [
  {
    id: 'reader',
    name: 'Reader Agent',
    provider: 'openai',
    model: 'gpt-4o-mini',
    description: 'Reads and summarizes code structure',
    status: 'idle',
    output: '',
  },
  {
    id: 'reviewer',
    name: 'Reviewer Agent',
    provider: 'anthropic',
    model: 'claude-sonnet-4-5-20250929',
    description: 'Finds bugs, security issues & performance problems',
    status: 'idle',
    output: '',
  },
  {
    id: 'fixer',
    name: 'Fixer Agent',
    provider: 'anthropic',
    model: 'claude-sonnet-4-5-20250929',
    description: 'Produces corrected production-ready code',
    status: 'idle',
    output: '',
  },
];

export const BACKEND_SCENARIO = `// Node.js Express API - User Authentication & Data Service
const express = require('express');
const mysql = require('mysql');
const app = express();

// Database connection with hardcoded credentials
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Admin@123!',           // SECRET EXPOSED
  database: 'production_users'
});

const API_SECRET = 'sk-prod-abc123xyz789secret';  // API key exposed

app.use(express.json());

// No authentication middleware!
app.get('/users', (req, res) => {
  const search = req.query.name;
  // SQL INJECTION vulnerability
  const query = \`SELECT * FROM users WHERE name = '\${search}'\`;
  db.query(query, (err, results) => {
    res.json(results);
  });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  // SQL INJECTION + storing plain-text passwords
  const query = \`SELECT * FROM users WHERE username='\${username}' AND password='\${password}'\`;
  db.query(query, (err, results) => {
    if (results.length > 0) {
      res.json({ success: true, token: API_SECRET });
    } else {
      res.json({ success: false });
    }
  });
});

// O(n³) nested loop — performance disaster
app.get('/analytics', (req, res) => {
  const users = Array.from({ length: 1000 });
  const orders = Array.from({ length: 1000 });
  const products = Array.from({ length: 1000 });
  const results = [];
  for (let i = 0; i < users.length; i++) {
    for (let j = 0; j < orders.length; j++) {
      for (let k = 0; k < products.length; k++) {
        results.push({ user: i, order: j, product: k });
      }
    }
  }
  res.json(results);
});

app.listen(3000);`;

export const FRONTEND_SCENARIO = `// React ProductCard Component
import React from 'react';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <div style={{
      width: '320px',           // fixed width, breaks RTL layouts
      border: '1px solid #ccc',
      padding: '16px',
      marginLeft: '24px',       // RTL bug: should use marginInlineStart
      fontFamily: 'Arial'
    }}>
      <img
        src={product.imageUrl}
        alt=""                   // missing alt text (accessibility)
        style={{ width: '320px', height: '200px' }}
      />
      <h2 style={{
        textAlign: 'left',      // RTL bug: should use logical property
        fontSize: '18px',
        color: '#333'
      }}>
        {product.name}
      </h2>
      <p style={{
        textAlign: 'left',      // RTL bug again
        marginLeft: '0px',      // should use marginInlineStart
        color: '#666',
        fontSize: '14px'
      }}>
        {product.description}
      </p>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '12px'
      }}>
        <span style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#000'
        }}>
          \${product.price}       {/* no currency formatting, no i18n */}
        </span>
        <button style={{
          backgroundColor: '#007bff',
          color: 'white',
          padding: '8px 16px',
          border: 'none',
          cursor: 'pointer',
          width: '120px'         // fixed width button breaks in Arabic
        }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;`;
