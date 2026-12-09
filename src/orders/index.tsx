import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

import fetchProducts, { saveOrder } from '../api';
import Footer from '../footer';
import { checkIsSelected } from './helpers';
import OrderLocation from './OrderLocation';
import OrderSummary from './OrderSummary';
import ProductsList from './ProductsList';
// eslint-disable-next-line import-helpers/order-imports
import StepsHeader from './StepsHeader';

import './styles.css';
import { OrderLocationData, Product } from './types';

const Order = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [orderLocation, setOrderLocation] = useState<OrderLocationData>();
  const totalPrice = selectedProducts.reduce((sum, item) => sum + item.price, 0);

  useEffect(() => {
    fetchProducts()
      .then((response) => setProducts(response.data))
      .catch(() => toast.warning('Erro ao carregar produtos'))
      .finally(() => setIsLoading(false));
  }, []);

  const handleSelectProduct = (product: Product) => {
    const isAlreadySelected = checkIsSelected(selectedProducts, product);

    if (isAlreadySelected) {
      const selected = selectedProducts.filter((item) => item.id !== product.id);
      setSelectedProducts(selected);
    } else {
      setSelectedProducts((previous) => [...previous, product]);
    }
  };

  const handleSubmit = () => {
    const productsIds = selectedProducts.map(({ id }) => ({ id }));
    const payload = {
      ...orderLocation!,
      products: productsIds,
    };

    saveOrder(payload).then((response) => {
      toast.success(`Pedido enviado com sucesso! N° ${response.data.id}`);
      setSelectedProducts([]);
    })
      .catch(() => {
        toast.warning('Erro ao enviar pedido');
      });
  };
  return (
    <>
      <div className="orders-container">
        <StepsHeader />
        {isLoading && (
          <p className="orders-loading">Carregando produtos... (o servidor pode levar alguns segundos para acordar)</p>
        )}
        <ProductsList
          products={products}
          onSelectProduct={handleSelectProduct}
          selectedProducts={selectedProducts}
        />
        <OrderLocation onChangeLocation={(location) => setOrderLocation(location)} />
        <OrderSummary
          amount={selectedProducts.length}
          totalPrice={totalPrice}
          onSubmit={handleSubmit}
        />
      </div>
      <Footer />
    </>
  );
};

export default Order;
