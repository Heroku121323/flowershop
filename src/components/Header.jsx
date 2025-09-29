import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { FiShoppingCart, FiMenu, FiX, FiSearch } from 'react-icons/fi'
import { useCart } from '../context/CartContext'

const HeaderContainer = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
`

const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 700;
  color: white;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    display: ${props => props.isOpen ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    flex-direction: column;
    padding: 1rem;
    box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  }
`

const NavLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 5px;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: rgba(255,255,255,0.1);
  }
`

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.1);
  border-radius: 25px;
  padding: 0.5rem 1rem;
  margin: 0 1rem;

  @media (max-width: 768px) {
    margin: 0.5rem 0;
    width: 100%;
  }
`

const SearchInput = styled.input`
  background: none;
  border: none;
  color: white;
  outline: none;
  padding: 0.5rem;
  width: 200px;

  &::placeholder {
    color: rgba(255,255,255,0.7);
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`

const CartButton = styled(Link)`
  position: relative;
  color: white;
  font-size: 1.5rem;
  padding: 0.5rem;
  border-radius: 50%;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: rgba(255,255,255,0.1);
  }
`

const CartBadge = styled.span`
  position: absolute;
  top: 0;
  right: 0;
  background: #ff4757;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: 600;
`

const MobileMenuButton = styled.button`
  display: none;
  color: white;
  font-size: 1.5rem;
  padding: 0.5rem;

  @media (max-width: 768px) {
    display: block;
  }
`

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { getTotalItems } = useCart()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
      setIsMenuOpen(false)
    }
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <HeaderContainer>
      <HeaderContent>
        <Logo to="/">
          🌸 Цветочный магазин
        </Logo>
        
        <Nav isOpen={isMenuOpen}>
          <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
            Главная
          </NavLink>
          <NavLink to="/catalog" onClick={() => setIsMenuOpen(false)}>
            Каталог
          </NavLink>
          <NavLink to="/about" onClick={() => setIsMenuOpen(false)}>
            О нас
          </NavLink>
          
          <form onSubmit={handleSearch}>
            <SearchBar>
              <SearchInput
                type="text"
                placeholder="Поиск цветов..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <FiSearch />
            </SearchBar>
          </form>
        </Nav>

        <CartButton to="/cart" onClick={() => setIsMenuOpen(false)}>
          <FiShoppingCart />
          {getTotalItems() > 0 && (
            <CartBadge>{getTotalItems()}</CartBadge>
          )}
        </CartButton>

        <MobileMenuButton onClick={toggleMenu}>
          {isMenuOpen ? <FiX /> : <FiMenu />}
        </MobileMenuButton>
      </HeaderContent>
    </HeaderContainer>
  )
}

export default Header
