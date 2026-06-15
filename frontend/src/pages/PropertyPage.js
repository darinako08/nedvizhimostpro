import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './PropertyPage.css';

const API_URL = 'http://localhost:5001/api';

function PropertyPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [mediaList, setMediaList] = useState([]);

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await axios.get(`${API_URL}/properties/${id}`);
      setProperty(response.data);
      
      // Собираем все медиа (фото и видео) в один массив
      const photos = response.data.photos || [];
      const videos = response.data.videos || [];
      const allMedia = [...photos, ...videos];
      setMediaList(allMedia);
      
    } catch (error) {
      console.error('Error fetching property:', error);
      navigate('/catalog');
    } finally {
      setLoading(false);
    }
  };

  const nextMedia = () => {
    if (currentMediaIndex < mediaList.length - 1) {
      setCurrentMediaIndex(currentMediaIndex + 1);
    }
  };

  const prevMedia = () => {
    if (currentMediaIndex > 0) {
      setCurrentMediaIndex(currentMediaIndex - 1);
    }
  };

  const handleContact = () => {
    if (property?.owner_email) {
      window.location.href = `mailto:${property.owner_email}`;
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!property) return <div className="loading">Объект не найден</div>;

  const currentMedia = mediaList[currentMediaIndex];
  const isVideo = currentMedia?.file_type === 'video';
  const mediaUrl = currentMedia ? `http://localhost:5001${currentMedia.file_url}` : null;
  
  // Фоновое изображение для видео
  const thumbnailUrl = property.preview_image 
    ? `http://localhost:5001${property.preview_image}`
    : 'https://via.placeholder.com/800x500?text=Недвижимость';

  return (
    <div className="property-page">
      <div className="property-gallery">
        <div className="gallery-container">
          {mediaList.length > 0 ? (
            isVideo ? (
              <video 
                key={mediaUrl}
                controls 
                autoPlay={false}
                poster={thumbnailUrl}
                className="media-player"
              >
                <source src={mediaUrl} type="video/mp4" />
                Ваш браузер не поддерживает видео
              </video>
            ) : (
              <img src={mediaUrl} alt={property.title} />
            )
          ) : (
            <img src={thumbnailUrl} alt={property.title} />
          )}
          
          {mediaList.length > 1 && (
            <>
              <button onClick={prevMedia} className="gallery-nav prev" disabled={currentMediaIndex === 0}>
                ‹
              </button>
              <button onClick={nextMedia} className="gallery-nav next" disabled={currentMediaIndex === mediaList.length - 1}>
                ›
              </button>
            </>
          )}
        </div>
        
        {mediaList.length > 1 && (
          <div className="gallery-thumbs">
            {mediaList.map((media, index) => (
              <div 
                key={media.id} 
                className={`thumb ${index === currentMediaIndex ? 'active' : ''}`}
                onClick={() => setCurrentMediaIndex(index)}
              >
                {media.file_type === 'video' ? (
                  <div className="video-thumb">
                    <span>🎥</span>
                  </div>
                ) : (
                  <img src={`http://localhost:5001${media.file_url}`} alt={`Медиа ${index + 1}`} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="property-info">
        <h1>{property.title}</h1>
        <div className="property-price">{Number(property.price).toLocaleString()} ₽</div>
        
        <div className="property-details">
          <div className="detail-item">
            <span className="detail-label">Количество комнат:</span>
            <span>{property.rooms || '-'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Ванные комнаты:</span>
            <span>{property.bathrooms || '-'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Площадь:</span>
            <span>{property.area || '-'} м²</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Этаж:</span>
            <span>{property.floor}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Год постройки:</span>
            <span>{property.year || '-'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Тип недвижимости:</span>
            <span>{property.type}</span>
          </div>
        </div>

        <div className="property-description">
          <h3>Описание объекта</h3>
          <p>{property.description || 'Нет описания'}</p>
        </div>

        <div className="property-location">
          <h3>Месторасположение</h3>
          <p>{property.city}, {property.address || 'Адрес не указан'}</p>
        </div>

        <div className="property-contacts">
          <h3>Контакты</h3>
          <p>{property.owner_phone || 'Не указан'}</p>
          <p>{property.owner_email || 'Не указан'}</p>
          <button onClick={handleContact} className="contact-btn">
            Связаться с продавцом
          </button>
        </div>
      </div>
    </div>
  );
}

export default PropertyPage;