import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import PropertyCard from '../components/PropertyCard';
import './CatalogPage.css';

const API_URL = 'http://localhost:5001/api';

function CatalogPage() {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: '',
    address: '',      
    type: '',
    minPrice: '',   
    maxPrice: '',   
    rooms: '',
    search: '',
    minArea: '',    
    maxArea: ''     
  });
  const [sortBy, setSortBy] = useState('date');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setFilters({
      city: params.get('city') || '',
      address: params.get('address') || '',      
      type: params.get('type') || '',
      minPrice: params.get('minPrice') || '',   
      maxPrice: params.get('maxPrice') || '',   
      rooms: params.get('rooms') || '',
      search: params.get('search') || '',
      minArea: params.get('minArea') || '',
      maxArea: params.get('maxArea') || ''
    });
  }, [location.search]);

  useEffect(() => {
    fetchProperties();
  }, [filters]);

  const fetchProperties = async () => {
  setLoading(true);
  try {
    const params = new URLSearchParams();
    if (filters.city) params.append('city', filters.city);
    if (filters.address) params.append('address', filters.address);
    if (filters.type) params.append('type', filters.type);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.rooms) params.append('rooms', filters.rooms);
    if (filters.search) params.append('search', filters.search);
    if (filters.minArea) params.append('minArea', filters.minArea);
    if (filters.maxArea) params.append('maxArea', filters.maxArea);
    
    console.log('Fetching properties with params:', params.toString());
    const response = await axios.get(`${API_URL}/properties?${params.toString()}`);
    console.log('Received properties:', response.data);
    console.log('Number of properties:', response.data.length);
    
    setProperties(response.data);
    applySort(response.data, sortBy);
  } catch (error) {
    console.error('Error fetching properties:', error);
  } finally {
    setLoading(false);
  }
};

  const applySort = (data, sort) => {
    let sorted = [...data];
    switch (sort) {
      case 'price_asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'area_asc':
        sorted.sort((a, b) => (a.area || 0) - (b.area || 0));
        break;
      case 'area_desc':
        sorted.sort((a, b) => (b.area || 0) - (a.area || 0));
        break;
      default:
        sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    }
    setFilteredProperties(sorted);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    applySort(properties, e.target.value);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    
    const params = new URLSearchParams();
    if (newFilters.city) params.append('city', newFilters.city);
    if (newFilters.address) params.append('address', newFilters.address);
    if (newFilters.type) params.append('type', newFilters.type);
    if (newFilters.minPrice) params.append('minPrice', newFilters.minPrice);
    if (newFilters.maxPrice) params.append('maxPrice', newFilters.maxPrice);
    if (newFilters.rooms) params.append('rooms', newFilters.rooms);
    if (newFilters.search) params.append('search', newFilters.search);
    if (newFilters.minArea) params.append('minArea', newFilters.minArea);
    if (newFilters.maxArea) params.append('maxArea', newFilters.maxArea);
    
    navigate(`/catalog?${params.toString()}`);
  };

  const handleResetFilters = () => {
    const resetFilters = {
      city: '',
      address: '',
      type: '',
      minPrice: '',
      maxPrice: '',
      rooms: '',
      search: '',
      minArea: '',
      maxArea: ''
    };
    setFilters(resetFilters);
    navigate('/catalog');
  };

  return (
    <div className="catalog-page">
      <div className="filters-sidebar">
        <h3>Фильтры</h3>

        <div className="filter-group">
          <label>Город</label>
          <input
            type="text"
            name="city"
            placeholder="Введите город"
            value={filters.city}
            onChange={handleFilterChange}
            list="cities"
          />
          
        </div>

        <div className="filter-group">
          <label>Улица / Район</label>
          <input
            type="text"
            name="address"
            placeholder="Улица, район..."
            value={filters.address}
            onChange={handleFilterChange}
          />
        </div>

        <div className="filter-group">
          <label>Тип недвижимости</label>
          <select name="type" value={filters.type} onChange={handleFilterChange}>
            <option value="">Любой</option>
            <option value="Квартира">Квартира</option>
            <option value="Дом">Дом</option>
            <option value="Коммерческая">Коммерческая</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Цена (₽)</label>
          <div className="price-inputs">
            <input 
              type="number" 
              name="minPrice"
              placeholder="От" 
              value={filters.minPrice} 
              onChange={handleFilterChange}
              min="0"
              step="100000"
            />
            <span>-</span>
            <input 
              type="number" 
              name="maxPrice"
              placeholder="До" 
              value={filters.maxPrice} 
              onChange={handleFilterChange}
              min="0"
              step="100000"
            />
          </div>
        </div>

        <div className="filter-group">
          <label>Площадь (м²)</label>
          <div className="price-inputs">
            <input 
              type="number" 
              name="minArea"
              placeholder="От" 
              value={filters.minArea} 
              onChange={handleFilterChange}
              min="0"
              step="10"
            />
            <span>-</span>
            <input 
              type="number" 
              name="maxArea"
              placeholder="До" 
              value={filters.maxArea} 
              onChange={handleFilterChange}
              min="0"
              step="10"
            />
          </div>
        </div>

        <div className="filter-group">
          <label>Количество комнат</label>
          <select name="rooms" value={filters.rooms} onChange={handleFilterChange}>
            <option value="">Любое</option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5+</option>
          </select>
        </div>

        <button onClick={handleResetFilters} className="reset-filters-btn">
          Сбросить все фильтры
        </button>
      </div>

      <div className="catalog-content">
        <div className="catalog-header">
          <h2>Объявления</h2>
          <div className="sort-control">
            <label>Сортировать по:</label>
            <select value={sortBy} onChange={handleSortChange}>
              <option value="date">Дате (новые)</option>
              <option value="price_asc">Цене (возрастание)</option>
              <option value="price_desc">Цене (убывание)</option>
              <option value="area_asc">Площади (возрастание)</option>
              <option value="area_desc">Площади (убывание)</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading">Загрузка...</div>
        ) : filteredProperties.length === 0 ? (
          <div className="no-results">
            <h3>Ничего не найдено</h3>
            <p>Попробуйте изменить параметры поиска</p>
          </div>
        ) : (
          <div className="grid">
            {filteredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CatalogPage;