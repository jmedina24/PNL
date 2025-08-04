import React, { useEffect, useState } from "react";

const Countdown = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const now = new Date();
    const deadline = new Date(targetDate);
    const difference = deadline - now;

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isTimeUp: true,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isTimeUp: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (timeLeft.isTimeUp) {
    return (
      <h2
        style={{
          color: "white",
          textAlign: "center",
          backgroundColor: "black",
          padding: "0.3rem",
          fontSize: "1.2rem",
          margin: 0,
        }}
      >
        ¡Las inscripciones han finalizado!
      </h2>
    );
  }

  const containerStyle = {
    fontFamily: "sans-serif",
    backgroundColor: "black",
    padding: "0.6rem 1rem",
    color: "white",
    textAlign: "center",
    userSelect: "none",
  };

  const titleStyle = {
    margin: "0 0 0.6rem",
    fontWeight: "600",
    fontSize: "1.2rem",
  };

  // Estilos para la fila números + dos puntos
  const numbersRowStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "white",
    lineHeight: 1,
  };

  // Cada bloque número + dos puntos
  const numberWithColonStyle = {
    display: "flex",
    alignItems: "center",
    minWidth: "40px",
    justifyContent: "center",
    userSelect: "none",
  };

  // Último número sin dos puntos
  const lastNumberStyle = {
    minWidth: "40px",
    textAlign: "center",
    userSelect: "none",
    fontWeight: "700",
    color: "red",
  };

  // Estilo de los dos puntos
  const colonStyle = {
    marginLeft: "4px",
    fontWeight: "700",
  };

  // Fila etiquetas alineadas horizontalmente, mismo ancho que número+dos puntos
  const labelsRowStyle = {
    display: "flex",
    justifyContent: "center",
    marginTop: "0.1rem",
    fontSize: "0.7rem",
    fontWeight: "600",
    color: "white",
  };

  const labelBoxStyle = {
    minWidth: "40px",
    textAlign: "center",
    userSelect: "none",
  };

  return (
    <div style={containerStyle}>
      <h2 style={titleStyle}>Las inscripciones cierran en:</h2>

      <div style={numbersRowStyle}>
        <div style={numberWithColonStyle}>
          {String(timeLeft.days).padStart(2, "0")}
          <div style={colonStyle}>:</div>
        </div>

        <div style={numberWithColonStyle}>
          {String(timeLeft.hours).padStart(2, "0")}
          <div style={colonStyle}>:</div>
        </div>

        <div style={numberWithColonStyle}>
          {String(timeLeft.minutes).padStart(2, "0")}
          <div style={colonStyle}>:</div>
        </div>

        <div style={lastNumberStyle}>{String(timeLeft.seconds).padStart(2, "0")}</div>
      </div>

      <div style={labelsRowStyle}>
        <div style={labelBoxStyle}>DÍAS</div>
        <div style={labelBoxStyle}>HORAS</div>
        <div style={labelBoxStyle}>MINUTOS</div>
        <div style={labelBoxStyle}>SEGUNDOS</div>
      </div>
    </div>
  );
};

export default Countdown;




