import React from 'react';
import { formatCurrency } from '../utils/formatCurrency';

const ProductPrice = ({ price }) => {
  return <span>{formatCurrency(price)}</span>;
};

export default ProductPrice;
