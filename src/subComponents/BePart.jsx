import React from 'react'
import '../css/bePart.css';

const BePart = () => {
    const handleClick = () => {
        const phoneNumber = '59812345678';
        const message = encodeURIComponent('¡Hola!, quiero ser parte del curso');
        const url = `https://wa.me/${phoneNumber}?text=${message}`;
        window.open(url, '_blank');
    };

  return (
    <div className='btn__container'>
        <button className='btn__bePart' onClick={handleClick}>
            ¡QUIERO SER PARTE YA! <span className='btn__arrow'><i className="bi bi-chevron-right"></i></span>
        </button>
    </div>
  )
}

export default BePart