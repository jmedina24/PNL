import React from 'react'
import '../css/whyPNL.css';

const WhyPNL = () => {
  return (
    <div className='whyPNL__container'>
        <div className='whyPNL__title-container'>
            <h2 className='whyPNL__title'>¿POR QUÉ PROGRAMACIÓN NEURO-LINGÜÍSTICA?</h2>
        </div>
        <div className='whyPNL__description-container'>
            <p className='whyPNL__description'>
                La PNL es un modelo <span className='whyPNL__description-style-bi'>-y una tecnología de intervención-</span> basado en la presuposición operativa de que todo comportamiento tiene una estructura que puede ser descrita, aprendida y modificada <span className='whyPNL__description-style-i'>(reprogramada)</span>. 
            </p>
            <p className='whyPNL__description'>
               Te permite descubrir qué es eso “invisible” que cada persona hace ‘dentro de su cabeza’ para pensar, sentir, decidir y actuar como lo hace.  
            </p>
            <p className='whyPNL__description'>
                La PNL no pretende dar una explicación de por qué se generan estas estructuras, sino describir cómo funcionan y ofrece un conjunto de herramientas y técnicas para intervenir eficazmente en ellas.
            </p>
            <p className='whyPNL__description'>
                <span className='whyPNL__description-style-bu'>En síntesis, es una tecnología para</span> reestructurar la experiencia humana desde su <span className='whyPNL__description-style-bu'>arquitectura interna.</span>
            </p>
        </div>
        <div className='whyPNL__capability-container'>
            <h6 className='whyPNL__capability-title'>Con la PNL serás capaz de:</h6>
            <ul className='whyPNL__capability-list'>
                <li className="whyPNL_capability-item">Comprender cómo cada cliente estructura internamente su realidad...</li>
                <li className="whyPNL_capability-item">Interpretar con precisión su lenguaje verbal y no verbal...</li>
                <li className="whyPNL_capability-item">Diseñar preguntas de precisión que generen impacto profundo...</li>
                <li className="whyPNL_capability-item">Comunicarte de forma persuasiva, profunda e hipnótica...</li>
                <li className="whyPNL_capability-item">Identificar, sembrar y cambiar creencias con efectividad...</li>
                <li className="whyPNL_capability-item">Detectar los ‘programas mentales’ que impiden el cambio... y</li>
                <li className="whyPNL_capability-item">Rediseñar dichos programas para que tus clientes logren sus objetivos con facilidad.</li>
            </ul>
            <div className='whyPNL__capability-conclusion-container'>
                <p className='whyPNL__capability-conclusion'>
                    Porque no basta con escuchar activamente sus palabras.<br /> <span className='whyPNL__capability-special-text'>Necesitas saber lo que están haciendo en su mente mientras te las dicen.</span>
                </p>
            </div>
        </div>
    </div>
  )
}

export default WhyPNL