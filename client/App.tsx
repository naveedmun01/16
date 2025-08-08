import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const App = () => {
  return (
    <div className="app">
      <h1>WeatherNow Full Feature Site</h1>
      <p>Radar + 7 Day Forecast + UV + AQI</p>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);