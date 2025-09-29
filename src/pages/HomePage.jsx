import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { FiArrowRight, FiStar, FiTruck, FiShield, FiHeart } from 'react-icons/fi'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const HomeContainer = styled.div`
  min-height: calc(100vh - 200px);
`

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="white" opacity="0.1"/><circle cx="75" cy="75" r="1" fill="white" opacity="0.1"/><circle cx="50" cy="10" r="0.5" fill="white" opacity="0.1"/><circle cx="10" cy="60" r="0.5" fill="white" opacity="0.1"/><circle cx="90" cy="40" r="0.5" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
    opacity: 0.3;
  }
`

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px;
`

const HeroTitle = styled.h1`
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const HeroSubtitle = styled.p`
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  color: #667eea;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  text-decoration: none;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  }
`

const FeaturesSection = styled.section`
  padding: 4rem 0;
  background: white;
`

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const FeatureCard = styled.div`
  text-align: center;
  padding: 2rem;
  border-radius: 15px;
  background: #f8f9fa;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`

const FeatureIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #667eea;
`

const FeatureTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #2c3e50;
`

const FeatureDescription = styled.p`
  color: #7f8c8d;
  line-height: 1.6;
`

const CategoriesSection = styled.section`
  padding: 4rem 0;
  background: #f8f9fa;
`

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 3rem;
  color: #2c3e50;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const CategoryCard = styled(Link)`
  background: white;
  border-radius: 20px;
  padding: 3rem 2rem;
  text-align: center;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 35px rgba(0,0,0,0.15);
  }
`

const CategoryIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 1rem;
`

const CategoryTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #2c3e50;
`

const CategoryDescription = styled.p`
  color: #7f8c8d;
  line-height: 1.6;
`

const PopularSection = styled.section`
  padding: 4rem 0;
  background: white;
`

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const ViewAllButton = styled(Link)`
  display: block;
  text-align: center;
  margin-top: 3rem;
  color: #667eea;
  font-weight: 600;
  text-decoration: none;
  font-size: 1.1rem;
  transition: color 0.3s ease;

  &:hover {
    color: #764ba2;
  }
`

const HomePage = () => {
  const popularProducts = products.filter(product => product.popular).slice(0, 4)
  const categories = [
    {
      id: 'bouquet',
      name: 'Букеты',
      icon: '🌹',
      description: 'Свежие букеты для любого повода'
    },
    {
      id: 'plant',
      name: 'Комнатные растения',
      icon: '🌱',
      description: 'Зеленые друзья для вашего дома'
    },
    {
      id: 'gift',
      name: 'Подарки',
      icon: '🎁',
      description: 'Готовые подарочные наборы'
    }
  ]

  return (
    <HomeContainer>
      <HeroSection>
        <HeroContent>
          <HeroTitle>Красота в каждом цветке</HeroTitle>
          <HeroSubtitle>
            Создаем неповторимые букеты и выращиваем здоровые растения. 
            Доставляем радость и красоту прямо к вашей двери.
          </HeroSubtitle>
          <CTAButton to="/catalog">
            Смотреть каталог
            <FiArrowRight />
          </CTAButton>
        </HeroContent>
      </HeroSection>

      <FeaturesSection>
        <div className="container">
          <FeaturesGrid>
            <FeatureCard>
              <FeatureIcon>
                <FiStar />
              </FeatureIcon>
              <FeatureTitle>Качество</FeatureTitle>
              <FeatureDescription>
                Только свежие цветы от проверенных поставщиков
              </FeatureDescription>
            </FeatureCard>
            <FeatureCard>
              <FeatureIcon>
                <FiTruck />
              </FeatureIcon>
              <FeatureTitle>Доставка</FeatureTitle>
              <FeatureDescription>
                Быстрая доставка по всей Москве в течение дня
              </FeatureDescription>
            </FeatureCard>
            <FeatureCard>
              <FeatureIcon>
                <FiShield />
              </FeatureIcon>
              <FeatureTitle>Гарантия</FeatureTitle>
              <FeatureDescription>
                100% гарантия свежести и качества наших цветов
              </FeatureDescription>
            </FeatureCard>
            <FeatureCard>
              <FeatureIcon>
                <FiHeart />
              </FeatureIcon>
              <FeatureTitle>С любовью</FeatureTitle>
              <FeatureDescription>
                Каждый букет создается с особой заботой и вниманием
              </FeatureDescription>
            </FeatureCard>
          </FeaturesGrid>
        </div>
      </FeaturesSection>

      <CategoriesSection>
        <div className="container">
          <SectionTitle>Наши категории</SectionTitle>
          <CategoriesGrid>
            {categories.map(category => (
              <CategoryCard key={category.id} to={`/catalog?category=${category.id}`}>
                <CategoryIcon>{category.icon}</CategoryIcon>
                <CategoryTitle>{category.name}</CategoryTitle>
                <CategoryDescription>{category.description}</CategoryDescription>
              </CategoryCard>
            ))}
          </CategoriesGrid>
        </div>
      </CategoriesSection>

      <PopularSection>
        <div className="container">
          <SectionTitle>Популярные товары</SectionTitle>
          <ProductsGrid>
            {popularProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsGrid>
          <ViewAllButton to="/catalog">
            Посмотреть все товары
          </ViewAllButton>
        </div>
      </PopularSection>
    </HomeContainer>
  )
}

export default HomePage
