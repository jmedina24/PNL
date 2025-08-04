import React from 'react'
import '../css/title.css';
import Edicion from '../images/5taEdicion.png';
import BePart from '../subComponents/BePart';

const Title = () => {
  return (
    <>
      <div className='title__container'>
        <h1 className='title'>
          <span className='title__main'>PNL</span> <br />PARA COACHES
        </h1>
        <img className='title__edition' src={Edicion} alt="Edición" />
      </div>

      <div className='title__description-container'>
        <p className='title__description'>
          Lo que nadie te enseñó y <span className='description__bold'>necesitas  comprender</span> para generar cambios de verdad
        </p>
      </div>
    
      <div className='title__description-box-container'>
        <p className='description__text'>
          Como coach, seguramente ya te diste cuenta de que en la mayoría de programas abundan los "qué", pero escasean los "cómo". 
        </p>
        <p className='description__text'>
          <span className='description__text-bold'>Se enseñan herramientas, pero no el funcionamiento de los procesos mentales en los que éstas han de aplicarse</span>, y mucho menos se entrenan las habilidades necesarias para usar dichas herramientas con verdadera precisión. 
        </p>
        <p className='description__text'>
          ¿El resultado? Coaches que no logran impactar, procesos que se estancan, y clientes que <span className='description__text-design'>-aunque quieren- </span>no consiguen cambiar de verdad.
        </p>
        <p className='description__text'>
          Y para resolver <span className='description__text-design'>(y evitar)</span> esto diseñé PNL para Coaches.
        </p>
      </div>

      <div className='title__last-description-container'>
        <p className='title__last-description'>
            Un programa online que ha reunido a profesionales, coaches y psicoterapeutas de más de 8 países de habla hispana.
        </p>
      </div>

      <div className='bePart'>
        <BePart />
      </div>
      
    </>
  )
}

export default Title;

