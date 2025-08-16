
import { useState } from 'react';
import Card from './Card'
import './App.css'

const App = () => {
  const cardsData = [
    { name: "Anjali Sharma", text: "I am Frontend Developer at GeeksforGeeks" },
    { name: "Shantanu", text: "I am the 12th class PCM Student" },
    { name: "Archana", text: "I am the mother of the 2 children" },
    { name: "Pushkar Singh", text: "I am the Electrician worker at the Company" },
  ];
  const fixedCards = cardsData.slice(0, 2); // first 2 cards fixed
  const carouselCards = cardsData.slice(2); // rest go into carousel
  const[currentIndex, setCurrentIndex] = useState(0);
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % cardsData.length)
  }

  const prevSlide = () =>{
     setCurrentIndex((prev) => (prev-1 + cardsData.length) % cardsData.length)
  }

  return (
   <div className='carousel'>
   <div
        className="carousel-track"
        style={{ transform: `translateX(-${currentIndex * 220}px)` }}
      >
   {cardsData.map((card, index) => (
     <Card key = {index} name = {card.name} text={card.text}/>
   ))}
   </div>
   <button className="prev" onClick={prevSlide}>&#10094;</button>
   <button className="next" onClick={nextSlide}>&#10095;</button>
   </div>
  ); 
}

export default App
