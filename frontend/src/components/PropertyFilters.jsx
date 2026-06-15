import React, { useState, useEffect } from 'react';
import './PropertyFilters.css';

function PropertyFilters({ onFilterChange, initialFilters = {} }) {
  const [filters, setFilters] = useState({
    search: initialFilters.search || '',
    city: initialFilters.city || '',
    address: initialFilters.address || '',
    minPrice: initialFilters.minPrice || '',
    maxPrice: initialFilters.maxPrice || '',
    rooms: initialFilters.rooms || 'all',
    type: initialFilters.type || 'all',
    minArea: initialFilters.minArea || '',
    maxArea: initialFilters.maxArea || ''
  });

  const [cities, setCities] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchCities();
  }, []);

  const fetchCities = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/properties/filters/cities');
      const data = await response.json();
      setCities(data);
    } catch (error) {
      console.error('Error fetching cities:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    
    if (name === 'search' || name === 'address') {
      const timeoutId = setTimeout(() => {
        onFilterChange(newFilters);
      }, 500);
      return () => clearTimeout(timeoutId);
    } else {
      onFilterChange(newFilters);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilterChange(filters);
  };

  const handleReset = () => {
    const resetFilters = {
      search: '',
      city: '',
      address: '',
      minPrice: '',
      maxPrice: '',
      rooms: 'all',
      type: 'all',
      minArea: '',
      maxArea: ''
    };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <div className="property-filters">
      <div className="filters-header">
        <h3>Поиск недвижимости</h3>
        <button 
          className="toggle-filters-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          {showFilters ? 'Скрыть фильтры ' : 'Показать фильтры '}
        </button>
      </div>

      <form onSubmit={handleSubmit} className={`filters-form ${showFilters ? 'show' : ''}`}>
        {/* Основной поиск по адресу */}
        <div className="filter-group full-width">
          <label>Поиск по адресу или городу</label>
          <input
            type="text"
            name="search"
            value={filters.search}
            onChange={handleChange}
            placeholder="Введите улицу, район или город..."
            className="search-input"
          />
        </div>

        <div className="filters-grid">
          {/* Город */}
          <div className="filter-group">
            <label>Город</label>
            <select name="city" value={filters.city} onChange={handleChange}>
              <option value="">Все города</option>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* Точный адрес */}
          <div className="filter-group">
            <label>Улица / Район</label>
            <input
              type="text"
              name="address"
              value={filters.address}
              onChange={handleChange}
              placeholder="Улица, район..."
            />
          </div>

          {/* Цена */}
          <div className="filter-group">
            <label>Цена от, ₽</label>
            <input
              type="number"
              name="minPrice"
              value={filters.minPrice}
              onChange={handleChange}
              placeholder="от"
            />
          </div>

          <div className="filter-group">
            <label>Цена до, ₽</label>
            <input
              type="number"
              name="maxPrice"
              value={filters.maxPrice}
              onChange={handleChange}
              placeholder="до"
            />
          </div>

          {/* Площадь */}
          <div className="filter-group">
            <label>Площадь от, м²</label>
            <input
              type="number"
              name="minArea"
              value={filters.minArea}
              onChange={handleChange}
              placeholder="от"
            />
          </div>

          <div className="filter-group">
            <label>Площадь до, м²</label>
            <input
              type="number"
              name="maxArea"
              value={filters.maxArea}
              onChange={handleChange}
              placeholder="до"
            />
          </div>

          {/* Комнаты */}
          <div className="filter-group">
            <label>Количество комнат</label>
            <select name="rooms" value={filters.rooms} onChange={handleChange}>
              <option value="all">Любые</option>
              <option value="1">1 комната</option>
              <option value="2">2 комнаты</option>
              <option value="3">3 комнаты</option>
              <option value="4">4 комнаты</option>
              <option value="5+">5+ комнат</option>
            </select>
          </div>

          {/* Тип недвижимости */}
          <div className="filter-group">
            <label>Тип недвижимости</label>
            <select name="type" value={filters.type} onChange={handleChange}>
              <option value="all">Все типы</option>
              <option value="apartment">Квартира</option>
              <option value="house">Дом</option>
              <option value="commercial">Коммерческая</option>
            </select>
          </div>
        </div>

        <div className="filters-actions">
          <button type="submit" className="apply-filters-btn">
            Применить фильтры
          </button>
          <button type="button" onClick={handleReset} className="reset-filters-btn">
            Сбросить все
          </button>
        </div>
      </form>
    </div>
  );
}

export default PropertyFilters;