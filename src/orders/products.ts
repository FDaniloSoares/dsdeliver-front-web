import macarraoEspaguete from '../assets/macarrao_espaguete.jpg';
import macarraoFusili from '../assets/macarrao_fusili.jpg';
import macarraoPenne from '../assets/macarrao_penne.jpg';
import pizzaBacon from '../assets/pizza_bacon.jpg';
import pizzaModa from '../assets/pizza_moda.jpg';
import pizzaPortuguesa from '../assets/pizza_portuguesa.jpg';
import risotoCarne from '../assets/risoto_carne.jpg';
import risotoFunghi from '../assets/risoto_funghi.jpg';
import { Product } from './types';

const products: Product[] = [
  {
    id: 1,
    name: 'Pizza Bacon',
    price: 49.9,
    imageUri: pizzaBacon,
    description: 'Pizza de bacon com mussarela, orégano, molho especial e tempero da casa.',
  },
  {
    id: 2,
    name: 'Pizza Moda da Casa',
    price: 59.9,
    imageUri: pizzaModa,
    description: 'Pizza à moda da casa, com molho especial e todos ingredientes básicos, e queijo à sua escolha.',
  },
  {
    id: 3,
    name: 'Pizza Portuguesa',
    price: 45.0,
    imageUri: pizzaPortuguesa,
    description: 'Pizza Portuguesa com molho especial, mussarela, presunto, ovos e especiarias.',
  },
  {
    id: 4,
    name: 'Risoto de Carne',
    price: 52.0,
    imageUri: risotoCarne,
    description: 'Risoto de carne com especiarias e um delicioso molho de acompanhamento.',
  },
  {
    id: 5,
    name: 'Risoto Funghi',
    price: 59.95,
    imageUri: risotoFunghi,
    description: 'Risoto Funghi feito com ingredientes finos e o toque especial do chef.',
  },
  {
    id: 6,
    name: 'Macarrão Espaguete',
    price: 35.9,
    imageUri: macarraoEspaguete,
    description: 'Macarrão fresco espaguete com molho especial e tempero da casa.',
  },
  {
    id: 7,
    name: 'Macarrão Fusili',
    price: 38.0,
    imageUri: macarraoFusili,
    description: 'Macarrão fusili com toque do chef e especiarias.',
  },
  {
    id: 8,
    name: 'Macarrão Penne',
    price: 37.9,
    imageUri: macarraoPenne,
    description: 'Macarrão penne fresco ao dente com tempero especial.',
  },
];

export default products;
