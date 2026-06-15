import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './PropertyPage.css';

function ExamplePropertyPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const examples = {
    0: {
      id: 0,
      title: 'ЖК "Золотые ключи"',
      price: 15000000,
      rooms: 3,
      bathrooms: 2,
      area: 85,
      floor: 5,
      totalFloors: 12,
      year: 2021,
      type: 'Квартира',
      city: 'Москва',
      address: 'ул. Тверская, 15',
      description: 'Просторная 3-комнатная квартира в центре города с панорамным видом на исторический центр. Выполнен качественный евроремонт с использованием премиальных материалов. Установлена техника ведущих мировых брендов. Развитая инфраструктура: школы, сады, магазины, рестораны в шаговой доступности. Закрытый двор с видеонаблюдением, подземный паркинг, консьерж-сервис. Отличная транспортная доступность: 5 минут до метро.',
      image: 'https://homehunter.ru/files/styles/newx500/public/photo/2018-11/zolotye_klyuchi_2_5.jpg',
      owner_name: 'Агентство недвижимости',
      owner_phone: '+7 (495) 123-45-67',
      owner_email: 'info@example.com'
    },
    1: {
      id: 1,
      title: 'Дом в Крылатском',
      price: 25000000,
      rooms: 5,
      bathrooms: 3,
      area: 180,
      floor: 2,
      totalFloors: 2,
      year: 2019,
      type: 'Дом',
      city: 'Московская область',
      address: 'СНТ Березка, участок 7',
      description: 'Уютный двухэтажный дом в экологически чистом районе. Участок 10 соток с ландшафтным дизайном, есть баня на дровах, гараж на 2 машины, беседка с мангалом. Дом построен из качественного бруса, установлены пластиковые окна, система отопления, кондиционирования. В доме 5 просторных комнат, кухня-гостиная 35 кв.м, три санузла. Отличное место для комфортной загородной жизни вдали от городской суеты.',
      image: 'https://avatars.mds.yandex.net/i?id=e89c60f60e05a62f3edbbd91fbdf550b_l-5235375-images-thumbs&n=13',
      owner_name: 'Собственник',
      owner_phone: '+7 (495) 987-65-43',
      owner_email: 'owner@example.com'
    },
    2: {
      id: 2,
      title: 'Офис в Деловом центре',
      price: 30000000,
      rooms: 4,
      bathrooms: 2,
      area: 120,
      floor: 8,
      totalFloors: 15,
      year: 2020,
      type: 'Коммерческая',
      city: 'Москва',
      address: 'Ленинградский проспект, 45',
      description: 'Современное офисное помещение класса А в бизнес-центре. Отличная транспортная доступность, собственная парковка для посетителей и сотрудников. Выполнена качественная отделка, установлена сплит-система, пожарная сигнализация, доступ по смарт-картам. В здании есть кафе, зоны отдыха, конференц-зал. Идеально подходит для представительства компании, юридической фирмы или IT-компании.',
      image: 'https://avatars.mds.yandex.net/i?id=c6d7c632d612434405ac770af2d1d481_l-5162789-images-thumbs&n=13',
      owner_name: 'Управляющая компания',
      owner_phone: '+7 (495) 456-78-90',
      owner_email: 'rent@example.com'
    }
  };

  const property = examples[id];

  if (!property) {
    return (
      <div className="property-page">
        <div className="loading">Объект не найден</div>
        <button onClick={() => navigate('/')} className="back-btn">Вернуться на главную</button>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU').format(price) + ' ₽';
  };

  const handleContact = () => {
    if (property.owner_email) {
      window.location.href = `mailto:${property.owner_email}`;
    }
  };

  return (
    <div className="property-page">
      <div className="property-gallery">
        <div className="gallery-container">
          <img src={property.image} alt={property.title} />
        </div>
      </div>

      <div className="property-info">
        <h1>{property.title}</h1>
        <div className="property-price">{formatPrice(property.price)}</div>
        
        <div className="property-details">
          <div className="detail-item">
            <span className="detail-label">Количество комнат:</span>
            <span>{property.rooms}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Ванные комнаты:</span>
            <span>{property.bathrooms}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Площадь:</span>
            <span>{property.area} м²</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Этаж:</span>
            <span>{property.floor}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Год постройки:</span>
            <span>{property.year}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Тип недвижимости:</span>
            <span>{property.type}</span>
          </div>
        </div>

        <div className="property-description">
          <h3>Описание объекта</h3>
          <p>{property.description}</p>
        </div>

        <div className="property-location">
          <h3>Месторасположение</h3>
          <p>{property.city}, {property.address}</p>
        </div>

        <div className="property-contacts">
          <h3>Контакты</h3>
          <p>{property.owner_phone || 'Не указан'}</p>
          <p>{property.owner_email || 'Не указан'}</p>
          <button onClick={handleContact} className="contact-btn">
            Связаться с продавцом
          </button>
        </div>

        <button onClick={() => navigate('/catalog')} className="back-to-catalog">
          ← Смотреть все объявления
        </button>
      </div>
    </div>
  );
}

export default ExamplePropertyPage;