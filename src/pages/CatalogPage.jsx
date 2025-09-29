import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import styled from 'styled-components'
import { FiFilter, FiX, FiChevronDown } from 'react-icons/fi'
import ProductCard from '../components/ProductCard'
import { products, categories, colors } from '../data/products'

const CatalogContainer = styled.div`
  min-height: calc(100vh - 200px);
  padding: 2rem 0;
`

const CatalogHeader = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  margin-bottom: 2rem;
`

const PageTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const PageDescription = styled.p`
  color: #7f8c8d;
  font-size: 1.1rem;
  line-height: 1.6;
`

const FilterSection = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
`

const FilterHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
`

const FilterTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: #2c3e50;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const ClearFiltersButton = styled.button`
  background: #e74c3c;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background: #c0392b;
  }
`

const FilterGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const FilterLabel = styled.label`
  font-weight: 600;
  color: #2c3e50;
  font-size: 0.9rem;
`

const FilterSelect = styled.select`
  padding: 0.8rem;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const FilterInput = styled.input`
  padding: 0.8rem;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const FilterCheckbox = styled.input`
  margin-right: 0.5rem;
`

const FilterCheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 0.9rem;
  color: #7f8c8d;

  &:hover {
    color: #2c3e50;
  }
`

const ResultsSection = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
`

const ResultsCount = styled.p`
  color: #7f8c8d;
  font-size: 1rem;
`

const SortSelect = styled.select`
  padding: 0.8rem 1rem;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 1rem;
  background: white;
  cursor: pointer;
  min-width: 200px;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`

const NoResults = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #7f8c8d;

  h3 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
    color: #2c3e50;
  }

  p {
    font-size: 1.1rem;
    line-height: 1.6;
  }
`

const MobileFilterButton = styled.button`
  display: none;
  background: #667eea;
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 1rem;
  width: 100%;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
  }
`

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    color: searchParams.get('color') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    popular: searchParams.get('popular') === 'true',
    search: searchParams.get('search') || ''
  })
  const [sortBy, setSortBy] = useState('name')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const [filteredProducts, setFilteredProducts] = useState(products)

  useEffect(() => {
    let filtered = [...products]

    // Поиск по названию
    if (filters.search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.description.toLowerCase().includes(filters.search.toLowerCase())
      )
    }

    // Фильтр по категории
    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category)
    }

    // Фильтр по цвету
    if (filters.color) {
      filtered = filtered.filter(product => product.color === filters.color)
    }

    // Фильтр по цене
    if (filters.minPrice) {
      filtered = filtered.filter(product => product.price >= parseInt(filters.minPrice))
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(product => product.price <= parseInt(filters.maxPrice))
    }

    // Фильтр по популярности
    if (filters.popular) {
      filtered = filtered.filter(product => product.popular)
    }

    // Сортировка
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price
        case 'price-desc':
          return b.price - a.price
        case 'name':
          return a.name.localeCompare(b.name)
        case 'popular':
          return b.popular - a.popular
        default:
          return 0
      }
    })

    setFilteredProducts(filtered)
  }, [filters, sortBy])

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    
    // Обновляем URL параметры
    const params = new URLSearchParams()
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v && v !== '') {
        params.set(k, v)
      }
    })
    setSearchParams(params)
  }

  const clearFilters = () => {
    setFilters({
      category: '',
      color: '',
      minPrice: '',
      maxPrice: '',
      popular: false,
      search: ''
    })
    setSearchParams({})
  }

  return (
    <CatalogContainer>
      <CatalogHeader>
        <PageTitle>Каталог цветов</PageTitle>
        <PageDescription>
          Выберите из нашего широкого ассортимента свежих цветов, 
          комнатных растений и подарочных наборов
        </PageDescription>
      </CatalogHeader>

      <div className="container">
        <MobileFilterButton onClick={() => setShowMobileFilters(!showMobileFilters)}>
          <FiFilter />
          Фильтры
        </MobileFilterButton>

        <FilterSection style={{ display: showMobileFilters ? 'block' : 'none' }}>
          <FilterHeader>
            <FilterTitle>
              <FiFilter />
              Фильтры
            </FilterTitle>
            <ClearFiltersButton onClick={clearFilters}>
              <FiX />
              Очистить
            </ClearFiltersButton>
          </FilterHeader>

          <FilterGrid>
            <FilterGroup>
              <FilterLabel>Поиск</FilterLabel>
              <FilterInput
                type="text"
                placeholder="Название или описание..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
              />
            </FilterGroup>

            <FilterGroup>
              <FilterLabel>Категория</FilterLabel>
              <FilterSelect
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
              >
                <option value="">Все категории</option>
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.name}
                  </option>
                ))}
              </FilterSelect>
            </FilterGroup>

            <FilterGroup>
              <FilterLabel>Цвет</FilterLabel>
              <FilterSelect
                value={filters.color}
                onChange={(e) => handleFilterChange('color', e.target.value)}
              >
                <option value="">Все цвета</option>
                {colors.map(color => (
                  <option key={color.id} value={color.id}>
                    {color.name}
                  </option>
                ))}
              </FilterSelect>
            </FilterGroup>

            <FilterGroup>
              <FilterLabel>Цена от</FilterLabel>
              <FilterInput
                type="number"
                placeholder="0"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
              />
            </FilterGroup>

            <FilterGroup>
              <FilterLabel>Цена до</FilterLabel>
              <FilterInput
                type="number"
                placeholder="10000"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
              />
            </FilterGroup>

            <FilterGroup>
              <FilterCheckboxLabel>
                <FilterCheckbox
                  type="checkbox"
                  checked={filters.popular}
                  onChange={(e) => handleFilterChange('popular', e.target.checked)}
                />
                Только популярные
              </FilterCheckboxLabel>
            </FilterGroup>
          </FilterGrid>
        </FilterSection>

        <ResultsSection>
          <ResultsHeader>
            <ResultsCount>
              Найдено товаров: {filteredProducts.length}
            </ResultsCount>
            <SortSelect
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">По названию</option>
              <option value="price-asc">Цена: по возрастанию</option>
              <option value="price-desc">Цена: по убыванию</option>
              <option value="popular">Популярные</option>
            </SortSelect>
          </ResultsHeader>

          {filteredProducts.length > 0 ? (
            <ProductsGrid>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </ProductsGrid>
          ) : (
            <NoResults>
              <h3>Товары не найдены</h3>
              <p>
                Попробуйте изменить параметры поиска или очистить фильтры
              </p>
            </NoResults>
          )}
        </ResultsSection>
      </div>
    </CatalogContainer>
  )
}

export default CatalogPage
