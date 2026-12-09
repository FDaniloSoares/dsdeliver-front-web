import axios from 'axios';

import localProducts from './orders/products';
import { OrderPayload, Product } from './orders/types';

const API_URL = process.env.REACT_APP_API_URL || 'https://node-api-two-beta.vercel.app';
const mapboxToken = process.env.REACT_APP_ACCESS_TOKEN_MAP_BOX;

// A API pode demorar alguns segundos na primeira chamada (cold start do Vercel).
// Se ela falhar, usamos a lista local de produtos (src/orders/products.ts) como reserva.
const fetchProducts = () => axios.get<Product[]>(`${API_URL}/products`)
  .then((response) => ({
    data: response.data.map((product) => ({ ...product, price: Number(product.price) })),
  }))
  .catch(() => ({ data: localProducts }));

export const fetchLocalMapBox = (local: string) => axios(`https://api.mapbox.com/geocoding/v5/mapbox.places/${local}.json?access_token=${mapboxToken}`);

export const saveOrder = (payload: OrderPayload) => axios.post(`${API_URL}/orders`, payload);

export default fetchProducts;
