import { useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from 'react-leaflet';
import AsyncSelect from 'react-select/async';
import { toast } from 'react-toastify';

import { fetchLocalMapBox } from '../api';
import { OrderLocationData } from './types';

const initialPosition = {
  lat: -3.748378,
  lng: -38.5257507,
};

type Place = {
    label?:string;
    value?:string;
    position: {
        lat: number,
        lng: number,
    }
}

type Props = {
    // eslint-disable-next-line no-unused-vars
    onChangeLocation: (location:OrderLocationData) => void;
}

const OrderLocation = ({ onChangeLocation }: Props) => {
  const [address, setAddress] = useState<Place>({
    position: initialPosition,
  });

  // eslint-disable-next-line no-unused-vars
  const loadOptions = async (inputValue: string, callback: (places: Place[]) => void) => {
    try {
      const response = await fetchLocalMapBox(inputValue);

      const places = response.data.features.map((item: any) => ({
        label: item.place_name,
        value: item.place_name,
        position: {
          lat: item.center[1],
          lng: item.center[0],
        },
      }));

      callback(places);
    } catch {
      toast.warning('Erro ao buscar endereço', { toastId: 'mapbox-error' });
      callback([]);
    }
  };

  const handleChangeSelect = (place: Place) => {
    setAddress(place);
    onChangeLocation({
      latitude: place.position.lat,
      longitude: place.position.lng,
      address: place.label!,
    });
  };

  return (
    <div className="order-location-container">
      <div className="order-location-content">
        <h3 className="order-location-title">
          Selecione onde o pedido sera entregue
        </h3>
        <div className="filter-container">
          <AsyncSelect
            className="filter"
            placeholder="Digite um endereço"
            loadOptions={loadOptions}
            onChange={(value) => handleChangeSelect(value as Place)}
          />
        </div>
        <MapContainer
          center={address.position}
          zoom={15}
          key={address.position.lat}
          scrollWheelZoom
        >
          <TileLayer
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={address.position}>
            <Popup>
              {address.label}
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
};

export default OrderLocation;
