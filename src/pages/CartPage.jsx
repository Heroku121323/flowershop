import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { FiShoppingCart, FiTrash2, FiPlus, FiMinus, FiArrowLeft, FiCreditCard } from 'react-icons/fi'
import { useCart } from '../context/CartContext'

const CartContainer = styled.div`
  min-height: calc(100vh - 200px);
  padding: 2rem 0;
`

const CartHeader = styled.div`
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
  display: flex;
  align-items: center;
  gap: 1rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const BackButton = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
  margin-bottom: 1rem;
  transition: color 0.3s ease;

  &:hover {
    color: #764ba2;
  }
`

const CartContent = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`

const CartItems = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
`

const CartItem = styled.div`
  display: flex;
  gap: 1rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid #ecf0f1;

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
  }
`

const ItemImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;

  @media (max-width: 768px) {
    width: 100%;
    height: 200px;
  }
`

const ItemDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const ItemName = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
`

const ItemDescription = styled.p`
  color: #7f8c8d;
  font-size: 0.9rem;
  line-height: 1.4;
  margin-bottom: 0.5rem;
`

const ItemPrice = styled.div`
  font-size: 1.1rem;
  font-weight: 600;
  color: #e74c3c;
`

const ItemControls = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 1rem;

  @media (max-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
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
  padding: 0.5rem;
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
  padding: 0.5rem;
  text-align: center;
  width: 50px;
  font-size: 1rem;
  font-weight: 600;

  &:focus {
    outline: none;
  }
`

const RemoveButton = styled.button`
  background: #e74c3c;
  color: white;
  border: none;
  padding: 0.5rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.9rem;
  transition: background-color 0.3s ease;

  &:hover {
    background: #c0392b;
  }
`

const CartSummary = styled.div`
  background: white;
  border-radius: 15px;
  padding: 1.5rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  height: fit-content;
  position: sticky;
  top: 2rem;
`

const SummaryTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1rem;
`

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 0;
  border-bottom: 1px solid #ecf0f1;

  &:last-child {
    border-bottom: none;
    font-weight: 700;
    font-size: 1.2rem;
    color: #2c3e50;
  }
`

const SummaryLabel = styled.span`
  color: #7f8c8d;
`

const SummaryValue = styled.span`
  font-weight: 600;
  color: #2c3e50;
`

const CheckoutButton = styled.button`
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 1rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1rem;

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

const EmptyCart = styled.div`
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
    margin-bottom: 2rem;
  }
`

const ContinueShoppingButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #667eea;
  color: white;
  padding: 1rem 2rem;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: #764ba2;
    transform: translateY(-2px);
  }
`

const CartPage = () => {
  const { items, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart()
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const navigate = useNavigate()

  const formatPrice = (price) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0
    }).format(price)
  }

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity >= 1) {
      updateQuantity(productId, newQuantity)
    }
  }

  const handleCheckout = () => {
    setIsCheckingOut(true)
    // Имитация процесса оформления заказа
    setTimeout(() => {
      alert('Заказ успешно оформлен! Спасибо за покупку!')
      clearCart()
      navigate('/')
      setIsCheckingOut(false)
    }, 2000)
  }

  if (items.length === 0) {
    return (
      <CartContainer>
        <CartHeader>
          <BackButton to="/catalog">
            <FiArrowLeft />
            Вернуться к каталогу
          </BackButton>
          <PageTitle>
            <FiShoppingCart />
            Корзина
          </PageTitle>
        </CartHeader>

        <div className="container">
          <EmptyCart>
            <h3>Корзина пуста</h3>
            <p>
              Добавьте товары в корзину, чтобы оформить заказ
            </p>
            <ContinueShoppingButton to="/catalog">
              <FiShoppingCart />
              Перейти к покупкам
            </ContinueShoppingButton>
          </EmptyCart>
        </div>
      </CartContainer>
    )
  }

  return (
    <CartContainer>
      <CartHeader>
        <BackButton to="/catalog">
          <FiArrowLeft />
          Вернуться к каталогу
        </BackButton>
        <PageTitle>
          <FiShoppingCart />
          Корзина ({items.length})
        </PageTitle>
      </CartHeader>

      <CartContent>
        <CartItems>
          {items.map(item => (
            <CartItem key={item.id}>
              <ItemImage src={item.image} alt={item.name} />
              <ItemDetails>
                <ItemName>{item.name}</ItemName>
                <ItemDescription>{item.description}</ItemDescription>
                <ItemPrice>{formatPrice(item.price)}</ItemPrice>
              </ItemDetails>
              <ItemControls>
                <QuantityControls>
                  <QuantityButton
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    <FiMinus />
                  </QuantityButton>
                  <QuantityInput
                    type="number"
                    value={item.quantity}
                    onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                    min="1"
                  />
                  <QuantityButton
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                  >
                    <FiPlus />
                  </QuantityButton>
                </QuantityControls>
                <RemoveButton onClick={() => removeFromCart(item.id)}>
                  <FiTrash2 />
                  Удалить
                </RemoveButton>
              </ItemControls>
            </CartItem>
          ))}
        </CartItems>

        <CartSummary>
          <SummaryTitle>Итого</SummaryTitle>
          <SummaryRow>
            <SummaryLabel>Товары ({items.reduce((total, item) => total + item.quantity, 0)})</SummaryLabel>
            <SummaryValue>{formatPrice(getTotalPrice())}</SummaryValue>
          </SummaryRow>
          <SummaryRow>
            <SummaryLabel>Доставка</SummaryLabel>
            <SummaryValue>Бесплатно</SummaryValue>
          </SummaryRow>
          <SummaryRow>
            <SummaryLabel>Итого к оплате</SummaryLabel>
            <SummaryValue>{formatPrice(getTotalPrice())}</SummaryValue>
          </SummaryRow>
          <CheckoutButton onClick={handleCheckout} disabled={isCheckingOut}>
            <FiCreditCard />
            {isCheckingOut ? 'Оформляем заказ...' : 'Оформить заказ'}
          </CheckoutButton>
        </CartSummary>
      </CartContent>
    </CartContainer>
  )
}

export default CartPage
