import React, { useState, useEffect } from 'react'
import './styles/FixedTopBtn.scss'

const FixedTopBtn = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className={`FixedTopBtn ${isVisible ? 'show' : ''}`}>
        <button onClick={scrollToTop}>TOP</button>
        <a href="#none">
        </a>
        <p>
            1:1<br/>talk
        </p>
    </div>
  )
}

export default FixedTopBtn