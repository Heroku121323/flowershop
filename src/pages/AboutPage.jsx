import React, { useState } from 'react'
import styled from 'styled-components'
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend, FiCheckCircle } from 'react-icons/fi'

const AboutContainer = styled.div`
  min-height: calc(100vh - 200px);
  padding: 2rem 0;
`

const HeroSection = styled.section`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 0;
  text-align: center;
  margin-bottom: 4rem;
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
  opacity: 0.9;
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`

const ContentSection = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  margin-bottom: 4rem;
`

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 2rem;
  text-align: center;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const AboutText = styled.div`
  background: white;
  border-radius: 15px;
  padding: 3rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  margin-bottom: 3rem;

  p {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #7f8c8d;
    margin-bottom: 1.5rem;

    &:last-child {
      margin-bottom: 0;
    }
  }
`

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`

const FeatureCard = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`

const FeatureIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 1rem;
`

const FeatureTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1rem;
`

const FeatureDescription = styled.p`
  color: #7f8c8d;
  line-height: 1.6;
`

const ContactSection = styled.section`
  background: #f8f9fa;
  padding: 4rem 0;
  margin-bottom: 4rem;
`

const ContactGrid = styled.div`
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

const ContactInfo = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
`

const ContactTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1.5rem;
`

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  color: #7f8c8d;

  svg {
    color: #667eea;
    font-size: 1.2rem;
  }
`

const ContactForm = styled.form`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
`

const FormTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1.5rem;
`

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`

const FormLabel = styled.label`
  display: block;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
`

const FormInput = styled.input`
  width: 100%;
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

const FormTextarea = styled.textarea`
  width: 100%;
  padding: 0.8rem;
  border: 2px solid #ecf0f1;
  border-radius: 8px;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #667eea;
  }
`

const SubmitButton = styled.button`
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

const SuccessMessage = styled.div`
  background: #d4edda;
  color: #155724;
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const MapSection = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  margin-bottom: 4rem;
`

const MapContainer = styled.div`
  background: white;
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  text-align: center;
`

const MapTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 1rem;
`

const MapPlaceholder = styled.div`
  background: #f8f9fa;
  border: 2px dashed #dee2e6;
  border-radius: 10px;
  padding: 3rem;
  color: #7f8c8d;
  font-size: 1.1rem;
`

const AboutPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Имитация отправки формы
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
      setFormData({ name: '', email: '', phone: '', message: '' })
      
      setTimeout(() => {
        setIsSubmitted(false)
      }, 5000)
    }, 2000)
  }

  return (
    <AboutContainer>
      <HeroSection>
        <div className="container">
          <HeroTitle>О нашем магазине</HeroTitle>
          <HeroSubtitle>
            Мы создаем красоту и радость уже более 10 лет, 
            доставляя свежие цветы и растения прямо к вашей двери
          </HeroSubtitle>
        </div>
      </HeroSection>

      <ContentSection>
        <AboutText>
          <p>
            Добро пожаловать в наш цветочный магазин! Мы — команда профессионалов, 
            которые уже более 10 лет занимаются созданием красивых букетов и выращиванием 
            здоровых комнатных растений.
          </p>
          <p>
            Наша миссия — приносить радость и красоту в каждый дом. Мы тщательно отбираем 
            только самые свежие цветы от проверенных поставщиков и создаем уникальные 
            композиции для любого повода.
          </p>
          <p>
            Каждый наш букет создается с особой заботой и вниманием к деталям. 
            Мы понимаем, что цветы — это не просто подарок, это способ выразить 
            свои чувства и сделать день особенным.
          </p>
        </AboutText>

        <SectionTitle>Почему выбирают нас</SectionTitle>
        <FeaturesGrid>
          <FeatureCard>
            <FeatureIcon>🌹</FeatureIcon>
            <FeatureTitle>Свежесть</FeatureTitle>
            <FeatureDescription>
              Мы работаем только с проверенными поставщиками и гарантируем 
              свежесть наших цветов
            </FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🚚</FeatureIcon>
            <FeatureTitle>Быстрая доставка</FeatureTitle>
            <FeatureDescription>
              Доставляем заказы по всей Москве в течение дня, 
              сохраняя свежесть цветов
            </FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🎨</FeatureIcon>
            <FeatureTitle>Индивидуальный подход</FeatureTitle>
            <FeatureDescription>
              Создаем уникальные композиции с учетом ваших пожеланий 
              и особенностей повода
            </FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>💝</FeatureIcon>
            <FeatureTitle>Подарочная упаковка</FeatureTitle>
            <FeatureDescription>
              Красиво упаковываем каждый заказ, делая его идеальным подарком
            </FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>🌱</FeatureIcon>
            <FeatureTitle>Экспертные консультации</FeatureTitle>
            <FeatureDescription>
              Помогаем выбрать подходящие растения и даем советы по уходу
            </FeatureDescription>
          </FeatureCard>
          <FeatureCard>
            <FeatureIcon>⭐</FeatureIcon>
            <FeatureTitle>Гарантия качества</FeatureTitle>
            <FeatureDescription>
              100% гарантия свежести и качества всех наших товаров
            </FeatureDescription>
          </FeatureCard>
        </FeaturesGrid>
      </ContentSection>

      <ContactSection>
        <div className="container">
          <SectionTitle>Свяжитесь с нами</SectionTitle>
          <ContactGrid>
            <ContactInfo>
              <ContactTitle>Контактная информация</ContactTitle>
              <ContactItem>
                <FiPhone />
                <span>+7 (999) 123-45-67</span>
              </ContactItem>
              <ContactItem>
                <FiMail />
                <span>info@flowershop.ru</span>
              </ContactItem>
              <ContactItem>
                <FiMapPin />
                <span>ул. Цветочная, 123, Москва</span>
              </ContactItem>
              <ContactItem>
                <FiClock />
                <span>Пн-Вс: 9:00 - 21:00</span>
              </ContactItem>
            </ContactInfo>

            <ContactForm onSubmit={handleSubmit}>
              <FormTitle>Напишите нам</FormTitle>
              {isSubmitted && (
                <SuccessMessage>
                  <FiCheckCircle />
                  Сообщение отправлено! Мы свяжемся с вами в ближайшее время.
                </SuccessMessage>
              )}
              <FormGroup>
                <FormLabel>Имя *</FormLabel>
                <FormInput
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <FormLabel>Email *</FormLabel>
                <FormInput
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <FormLabel>Телефон</FormLabel>
                <FormInput
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </FormGroup>
              <FormGroup>
                <FormLabel>Сообщение *</FormLabel>
                <FormTextarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </FormGroup>
              <SubmitButton type="submit" disabled={isSubmitting}>
                <FiSend />
                {isSubmitting ? 'Отправляем...' : 'Отправить сообщение'}
              </SubmitButton>
            </ContactForm>
          </ContactGrid>
        </div>
      </ContactSection>

      <MapSection>
        <MapContainer>
          <MapTitle>Мы на карте</MapTitle>
          <MapPlaceholder>
            🗺️ Карта будет загружена здесь<br />
            <small>ул. Цветочная, 123, Москва</small>
          </MapPlaceholder>
        </MapContainer>
      </MapSection>
    </AboutContainer>
  )
}

export default AboutPage
