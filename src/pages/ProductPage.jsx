import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { FiShoppingCart, FiHeart, FiStar, FiArrowLeft, FiPlus, FiMinus } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'

const ProductContainer = styled.div`
  min-height: calc(100vh - 200px);
  padding: 2rem 0;
`

const BackButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #f8f9fa;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 500;
  color: #2c3e50;
  margin-bottom: 2rem;
  transition: all 0.3s ease;

  &:hover {
    background: #e9ecef;
    transform: translateX(-5px);
  }
`

const ProductContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`

const ImageSection = styled.div`
  position: sticky;
  top: 2rem;
`

const MainImage = styled.img`
  width: 100%;
  height: 400px;
  object-fit: cover;
  border-radius: 15px;
  margin-bottom: 1rem;
  box-shadow: 0 8px 25px rgba(0,0,0,0.1);
`

const ThumbnailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
`

const Thumbnail = styled.img`
  width: 100%;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  border: 2px solid ${props => props.active ? '#667eea' : 'transparent'};
  transition: all 0.3s ease;

  &:hover {
    border-color: #667eea;
  }
`

const ProductInfo = styled.div`
  padding: 1rem 0;
`

const ProductTitle = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 1rem;
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const ProductPrice = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: #e74c3c;
  margin-bottom: 1rem;
`

const ProductDescription = styled.p`
  color: #7f8c8d;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2rem;
`

const ProductDetails = styled.div`
  background: #f8f9fa;
  border-radius: 15px;
  padding: 1.5rem;
  margin-bottom: 2rem;
`

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 0;
  border-bottom: 1px solid #e9ecef;

  &:last-child {
    border-bottom: none;
  }
`

const DetailLabel = styled.span`
  font-weight: 600;
  color: #2c3e50;
`

const DetailValue = styled.span`
  color: #7f8c8d;
`

const StockStatus = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  color: ${props => props.inStock ? '#27ae60' : '#e74c3c'};
  margin-bottom: 2rem;
  font-size: 1.1rem;
`

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
`

const QuantityLabel = styled.label`
  font-weight: 600;
  color: #2c3e50;
`

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  border: 2px solid #ecf0f1;
  border-radius: 10px;
  overflow: hidden;
`

const QuantityButton = styled.button`
  background: #f8f9fa;
  border: none;
  padding: 0.8rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s ease;

  &:hover {
    background: #e9ecef;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const QuantityInput = styled.input`
  border: none;
  padding: 0.8rem;
  text-align: center;
  width: 60px;
  font-size: 1rem;
  font-weight: 600;

  &:focus {
    outline: none;
  }
`

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`

const AddToCartButton = styled.button`
  flex: 1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`

const WishlistButton = styled.button`
  background: white;
  color: #667eea;
  border: 2px solid #667eea;
  padding: 1rem;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: #667eea;
    color: white;
  }
`

const ReviewsSection = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
`

const ReviewsTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const ReviewItem = styled.div`
  padding: 1rem 0;
  border-bottom: 1px solid #ecf0f1;

  &:last-child {
    border-bottom: none;
  }
`

const ReviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
`

const ReviewAuthor = styled.span`
  font-weight: 600;
  color: #2c3e50;
`

const ReviewRating = styled.div`
  display: flex;
  gap: 0.2rem;
  color: #f39c12;
`

const ReviewText = styled.p`
  color: #7f8c8d;
  line-height: 1.6;
`

const ProductPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id))
    if (foundProduct) {
      setProduct(foundProduct)
    } else {
      navigate('/catalog')
    }
  }, [id, navigate])

  const handleAddToCart = () => {
    if (product && product.inStock) {
      for (let i = 0; i < quantity; i++) {
        addToCart(product)
      }
    }
  }

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity)
    }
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

  if (!product) {
    return <div>Загрузка...</div>
  }

  const reviews = [
    {
      id: 1,
      author: 'Анна Смирнова',
      rating: 5,
      text: 'Очень красивые цветы! Доставили быстро, все свежее. Рекомендую!'
    },
    {
      id: 2,
      author: 'Михаил Петров',
      rating: 4,
      text: 'Качество хорошее, но цена немного завышена. В целом доволен покупкой.'
    },
    {
      id: 3,
      author: 'Елена Козлова',
      rating: 5,
      text: 'Прекрасный букет! Жена была в восторге. Обязательно закажу еще.'
    }
  ]

  return (
    <ProductContainer>
      <div className="container">
        <BackButton onClick={() => navigate(-1)}>
          <FiArrowLeft />
          Назад к каталогу
        </BackButton>

        <ProductContent>
          <ImageSection>
            <MainImage 
              src={product.images[selectedImage]} 
              alt={product.name}
            />
            <ThumbnailGrid>
              {product.images.map((image, index) => (
                <Thumbnail
                  key={index}
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  active={selectedImage === index}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </ThumbnailGrid>
          </ImageSection>

          <ProductInfo>
            <ProductTitle>{product.name}</ProductTitle>
            <ProductPrice>{formatPrice(product.price)}</ProductPrice>
            <ProductDescription>{product.description}</ProductDescription>

            <ProductDetails>
              <DetailRow>
                <DetailLabel>Категория</DetailLabel>
                <DetailValue>{getCategoryName(product.category)}</DetailValue>
              </DetailRow>
              <DetailRow>
                <DetailLabel>Размер</DetailLabel>
                <DetailValue>{product.size}</DetailValue>
              </DetailRow>
              <DetailRow>
                <DetailLabel>Упаковка</DetailLabel>
                <DetailValue>{product.packaging}</DetailValue>
              </DetailRow>
              <DetailRow>
                <DetailLabel>Цвет</DetailLabel>
                <DetailValue>{product.color}</DetailValue>
              </DetailRow>
            </ProductDetails>

            <StockStatus inStock={product.inStock}>
              {product.inStock ? '✓ В наличии' : '✗ Нет в наличии'}
            </StockStatus>

            <QuantitySelector>
              <QuantityLabel>Количество:</QuantityLabel>
              <QuantityControls>
                <QuantityButton
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  <FiMinus />
                </QuantityButton>
                <QuantityInput
                  type="number"
                  value={quantity}
                  onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
                  min="1"
                  max="10"
                />
                <QuantityButton
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= 10}
                >
                  <FiPlus />
                </QuantityButton>
              </QuantityControls>
            </QuantitySelector>

            <ActionButtons>
              <AddToCartButton
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <FiShoppingCart />
                {product.inStock ? 'Добавить в корзину' : 'Нет в наличии'}
              </AddToCartButton>
              <WishlistButton>
                <FiHeart />
              </WishlistButton>
            </ActionButtons>

            <ReviewsSection>
              <ReviewsTitle>
                <FiStar />
                Отзывы покупателей
              </ReviewsTitle>
              {reviews.map(review => (
                <ReviewItem key={review.id}>
                  <ReviewHeader>
                    <ReviewAuthor>{review.author}</ReviewAuthor>
                    <ReviewRating>
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} fill={i < review.rating ? '#f39c12' : 'none'} />
                      ))}
                    </ReviewRating>
                  </ReviewHeader>
                  <ReviewText>{review.text}</ReviewText>
                </ReviewItem>
              ))}
            </ReviewsSection>
          </ProductInfo>
        </ProductContent>
      </div>
    </ProductContainer>
  )
}

export default ProductPage
