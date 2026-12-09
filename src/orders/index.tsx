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
  const [lastOrderKey, setLastOrderKey] = useState<string>();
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
    if (selectedProducts.length === 0) {
      toast.warning('Selecione ao menos um produto');
      return;
    }

    if (!orderLocation) {
      toast.warning('Selecione o endereço de entrega');
      return;
    }

    // Mesmo pedido = mesmos produtos (em qualquer ordem) para o mesmo endereço.
    const orderKey = JSON.stringify({
      products: selectedProducts.map(({ id }) => id).sort((a, b) => a - b),
      address: orderLocation.address,
      latitude: orderLocation.latitude,
      longitude: orderLocation.longitude,
    });

    // eslint-disable-next-line no-alert
    if (orderKey === lastOrderKey && !window.confirm(
      'Você já fez um pedido com estes mesmos produtos para este endereço. Deseja mesmo fazer outro pedido?',
    )) {
      return;
    }

    const productsIds = selectedProducts.map(({ id }) => ({ id }));
    const payload = {
      ...orderLocation,
      products: productsIds,
    };

    saveOrder(payload).then((response) => {
      toast.success(`Pedido enviado com sucesso! N° ${response.data.id}`);
      setLastOrderKey(orderKey);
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
