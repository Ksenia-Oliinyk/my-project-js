import { services } from './services';

const printPriceList = () => {
  services.forEach(service => {
    console.log(`${service.name}: ${service.price} credits`);
  });
};

export default printPriceList;
