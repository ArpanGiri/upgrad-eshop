import React from 'react';
import { useAppContext } from '../../common/AppContext';
import OrderStep1 from './OrderStep1';
import OrderStep2 from './OrderStep2';
import OrderStep3 from './OrderStep3';
import './CreateOrderPage.css';

function CreateOrderPage() {
  const { orderStep } = useAppContext();

  return (
    <div className="create-order-page">
      <div className="stepper-container">
        <div className="stepper">
          {['Items', 'Select Address', 'Confirm Order'].map((step, idx) => (
            <div key={idx} className="stepper-item">
              <div className={`stepper-circle ${idx <= orderStep ? 'active' : ''}`}>
                {idx + 1}
              </div>
              {idx < 2 && <div className="stepper-line"></div>}
            </div>
          ))}
        </div>
        <div className="stepper-labels">
          {['Items', 'Select Address', 'Confirm Order'].map((step, idx) => (
            <span key={idx} className={`stepper-label ${idx <= orderStep ? 'active' : ''}`}>
              {step}
            </span>
          ))}
        </div>
      </div>

      {orderStep === 0 && <OrderStep1 />}
      {orderStep === 1 && <OrderStep2 />}
      {orderStep === 2 && <OrderStep3 />}
    </div>
  );
}

export default CreateOrderPage;