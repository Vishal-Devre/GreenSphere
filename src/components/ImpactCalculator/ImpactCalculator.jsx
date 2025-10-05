import { useState } from 'react';
import './ImpactCalculator.css';

const ImpactCalculator = () => {
  const [formData, setFormData] = useState({
    electricity: '',
    gas: '',
    carMileage: '',
    flights: '',
    diet: 'average',
    recycling: 'average'
  });

  const [result, setResult] = useState(null);

  const calculateFootprint = () => {
    // Simple calculation (this would be more complex in a real app)
    const electricity = parseFloat(formData.electricity) || 0;
    const gas = parseFloat(formData.gas) || 0;
    const carMileage = parseFloat(formData.carMileage) || 0;
    const flights = parseFloat(formData.flights) || 0;

    let footprint = electricity * 0.5 + gas * 2 + carMileage * 0.3 + flights * 90;

    // Adjust for diet
    const dietFactors = {
      vegan: 0.8,
      vegetarian: 0.9,
      average: 1,
      meatHeavy: 1.2
    };
    footprint *= dietFactors[formData.diet];

    // Adjust for recycling
    const recyclingFactors = {
      excellent: 0.9,
      good: 0.95,
      average: 1,
      poor: 1.1
    };
    footprint *= recyclingFactors[formData.recycling];

    setResult({
      footprint: Math.round(footprint),
      category: footprint < 4000 ? 'Low' : footprint < 8000 ? 'Average' : 'High'
    });
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="impact-calculator">
      <div className="calculator-card card">
        <h2>Carbon Footprint Calculator</h2>
        <p className="calculator-description">
          Estimate your annual carbon footprint based on your lifestyle choices.
        </p>

        <div className="calculator-form">
          <div className="form-group">
            <label>Monthly Electricity Usage (kWh)</label>
            <input
              type="number"
              value={formData.electricity}
              onChange={(e) => handleChange('electricity', e.target.value)}
              placeholder="e.g., 300"
            />
          </div>

          <div className="form-group">
            <label>Monthly Natural Gas Usage (therms)</label>
            <input
              type="number"
              value={formData.gas}
              onChange={(e) => handleChange('gas', e.target.value)}
              placeholder="e.g., 50"
            />
          </div>

          <div className="form-group">
            <label>Annual Car Mileage</label>
            <input
              type="number"
              value={formData.carMileage}
              onChange={(e) => handleChange('carMileage', e.target.value)}
              placeholder="e.g., 12000"
            />
          </div>

          <div className="form-group">
            <label>Annual Flight Hours</label>
            <input
              type="number"
              value={formData.flights}
              onChange={(e) => handleChange('flights', e.target.value)}
              placeholder="e.g., 10"
            />
          </div>

          <div className="form-group">
            <label>Diet Type</label>
            <select
              value={formData.diet}
              onChange={(e) => handleChange('diet', e.target.value)}
            >
              <option value="vegan">Vegan</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="average">Average</option>
              <option value="meatHeavy">Meat-Heavy</option>
            </select>
          </div>

          <div className="form-group">
            <label>Recycling Habits</label>
            <select
              value={formData.recycling}
              onChange={(e) => handleChange('recycling', e.target.value)}
            >
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="average">Average</option>
              <option value="poor">Poor</option>
            </select>
          </div>

          <button 
            className="btn btn-primary calculate-btn"
            onClick={calculateFootprint}
          >
            Calculate My Footprint
          </button>
        </div>

        {result && (
          <div className="calculator-result">
            <h3>Your Estimated Carbon Footprint</h3>
            <div className="result-main">
              <div className="footprint-value">{result.footprint} kg CO₂/year</div>
              <div className={`footprint-category ${result.category.toLowerCase()}`}>
                {result.category} Impact
              </div>
            </div>
            <div className="result-tips">
              <h4>Tips to Reduce Your Footprint:</h4>
              <ul>
                <li>Switch to renewable energy sources</li>
                <li>Use public transportation or carpool</li>
                <li>Reduce meat consumption</li>
                <li>Improve home insulation</li>
                <li>Support carbon offset projects</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImpactCalculator;