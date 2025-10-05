import ImpactCalculator from '../../components/ImpactCalculator/ImpactCalculator';
import './Impact.css';

const Impact = () => {
  return (
    <div className="impact">
      <div className="container">
        <div className="page-header">
          <h1>My Environmental Impact</h1>
          <p>Calculate and track your carbon footprint</p>
        </div>
        <ImpactCalculator />
      </div>
    </div>
  );
};

export default Impact;