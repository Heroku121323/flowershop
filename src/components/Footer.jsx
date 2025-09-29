import React from 'react'
import styled from 'styled-components'
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'

const FooterContainer = styled.footer`
  background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
  color: white;
  padding: 3rem 0 1rem;
  margin-top: 4rem;
`

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
`

const FooterSection = styled.div`
  h3 {
    margin-bottom: 1rem;
    color: #ecf0f1;
    font-size: 1.2rem;
  }

  p, li {
    margin-bottom: 0.5rem;
    color: #bdc3c7;
    line-height: 1.6;
  }

  ul {
    list-style: none;
  }

  li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.8rem;
  }
`

const ContactInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.8rem;
  color: #bdc3c7;
`

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;

  a {
    color: #bdc3c7;
    font-size: 1.5rem;
    transition: color 0.3s ease;

    &:hover {
      color: #3498db;
    }
  }
`

const FooterBottom = styled.div`
  border-top: 1px solid #34495e;
  margin-top: 2rem;
  padding-top: 1rem;
  text-align: center;
  color: #95a5a6;
`

const Footer = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterSection>
          <h3>О нас</h3>
          <p>
            Мы создаем красоту уже более 10 лет. Наши букеты и растения 
            приносят радость в каждый дом.
          </p>
          <SocialLinks>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="VK">📘</a>
          </SocialLinks>
        </FooterSection>

        <FooterSection>
          <h3>Контакты</h3>
          <ContactInfo>
            <FiPhone />
            <span>+7 (999) 123-45-67</span>
          </ContactInfo>
          <ContactInfo>
            <FiMail />
            <span>info@flowershop.ru</span>
          </ContactInfo>
          <ContactInfo>
            <FiMapPin />
            <span>ул. Цветочная, 123, Москва</span>
          </ContactInfo>
          <ContactInfo>
            <FiClock />
            <span>Пн-Вс: 9:00 - 21:00</span>
          </ContactInfo>
        </FooterSection>

        <FooterSection>
          <h3>Каталог</h3>
          <ul>
            <li>🌹 Букеты роз</li>
            <li>🌻 Сезонные цветы</li>
            <li>🌱 Комнатные растения</li>
            <li>🎁 Подарочные наборы</li>
            <li>💐 Свадебные букеты</li>
          </ul>
        </FooterSection>

        <FooterSection>
          <h3>Информация</h3>
          <ul>
            <li>Доставка и оплата</li>
            <li>Гарантии качества</li>
            <li>Уход за цветами</li>
            <li>Часто задаваемые вопросы</li>
            <li>Политика конфиденциальности</li>
          </ul>
        </FooterSection>
      </FooterContent>
      
      <FooterBottom>
        <p>&copy; 2024 Цветочный магазин. Все права защищены.</p>
      </FooterBottom>
    </FooterContainer>
  )
}

export default Footer
