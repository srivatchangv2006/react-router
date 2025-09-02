import React, { useState } from 'react';

const formatTemperature = (valueC, unit) => {
  if (unit === 'C') return `${valueC} °C`;
  const valueF = Math.round((valueC * 9) / 5 + 32);
  return `${valueF} °F`;
};

const Thermostat = () => {
  const [temperatureC, setTemperatureC] = useState(32);
  const [unit, setUnit] = useState('C');

  const increase = () => setTemperatureC(t => t + 1);
  const decrease = () => setTemperatureC(t => t - 1);
  const toggleUnit = () => setUnit(u => (u === 'C' ? 'F' : 'C'));

  return (
    <div className="thermostat">
      <h1>Thermostat</h1>
      <div className="temperature-display">
        {formatTemperature(temperatureC, unit)}
      </div>
      <div className="thermostat-controls">
        <button onClick={decrease}>-</button>
        <button onClick={increase}>+</button>
        <button onClick={toggleUnit}>Toggle °C/°F</button>
      </div>
    </div>
  );
};

export default Thermostat;


