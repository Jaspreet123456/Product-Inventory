const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CATEGORIES = [
  'Electronics',
  'Clothing',
  'Food & Beverages',
  'Home & Garden',
  'Sports',
  'Books',
  'Toys',
  'Health & Beauty',
  'Automotive',
  'Other',
];

const Product = sequelize.define(
  'Product',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Product name is required' },
        len: { args: [2, 100], msg: 'Product name must be between 2 and 100 characters' },
      },
    },
    category: {
      type: DataTypes.ENUM(...CATEGORIES),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Category is required' },
        isIn: { args: [CATEGORIES], msg: 'Invalid category' },
      },
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        notNull: { msg: 'Price is required' },
        min: { args: [0], msg: 'Price cannot be negative' },
      },
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: { msg: 'Quantity is required' },
        min: { args: [0], msg: 'Quantity cannot be negative' },
        isInt: { msg: 'Quantity must be a whole number' },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
      defaultValue: '',
    },
  },
  {
    tableName: 'products',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  }
);

module.exports = Product;
