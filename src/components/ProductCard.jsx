import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { FiShoppingCart, FiHeart } from 'react-icons/fi'
import { useCart } from '../context/CartContext'

const Card = styled.div`
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0,0,0,0.15);
  }
`

const ImageContainer = styled.div`
  position: relative;
  height: 250px;
  overflow: hidden;
`

const ProductImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;

  ${Card}:hover & {
    transform: scale(1.05);
  }
`

const Badge = styled.div`
  position: absolute;
  top: 10px;
  left: 10px;
  background: ${props => props.type === 'sale' ? '#ff4757' : '#2ed573'};
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 600;
`

const ActionButtons = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  opacity: 0;
  transition: opacity 0.3s ease;

  ${Card}:hover & {
    opacity: 1;
  }
`

const ActionButton = styled.button`
  background: rgba(255,255,255,0.9);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #666;

  &:hover {
    background: white;
    color: #ff4757;
    transform: scale(1.1);
  }
`

const CardContent = styled.div`
  padding: 1.5rem;
`

const ProductName = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  line-height: 1.4;
`

const ProductDescription = styled.p`
  color: #7f8c8d;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`

const ProductMeta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`

const Price = styled.div`
  font-size: 1.3rem;
  font-weight: 700;
  color: #e74c3c;
`

const Category = styled.span`
  background: #ecf0f1;
  color: #7f8c8d;
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
`

const AddToCartButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 0.8rem;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
`

const StockStatus = styled.div`
  font-size: 0.8rem;
  color: ${props => props.inStock ? '#27ae60' : '#e74c3c'};
  margin-bottom: 0.5rem;
  font-weight: 500;
`

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(price)
  }

  const getCategoryName = (category) => {
    const categories = {
      bouquet: 'Букет',
      plant: 'Растение',
      gift: 'Подарок'
    }
    return categories[category] || category
  }

  return (
    <Card>
      <Link to={`/product/${product.id}`}>
        <ImageContainer>
          <ProductImage src={product.image} alt={product.name} />
          {product.popular && <Badge type="sale">Популярное</Badge>}
          <ActionButtons>
            <ActionButton title="Добавить в избранное">
              <FiHeart />
            </ActionButton>
          </ActionButtons>
        </ImageContainer>
      </Link>

      <CardContent>
        <Link to={`/product/${product.id}`}>
          <ProductName>{product.name}</ProductName>
        </Link>
        
        <ProductDescription>{product.description}</ProductDescription>
        
        <ProductMeta>
          <Price>{formatPrice(product.price)}</Price>
          <Category>{getCategoryName(product.category)}</Category>
        </ProductMeta>

        <StockStatus inStock={product.inStock}>
          {product.inStock ? '✓ В наличии' : '✗ Нет в наличии'}
        </StockStatus>

        <AddToCartButton 
          onClick={handleAddToCart}
          disabled={!product.inStock}
        >
          <FiShoppingCart />
          {product.inStock ? 'В корзину' : 'Нет в наличии'}
        </AddToCartButton>
      </CardContent>
    </Card>
  )
}

export default ProductCard
