
import { OrderSummary, CustomerDetails } from '../types';

export const submitOrder = async (orderData: { summary: OrderSummary, customer: CustomerDetails }) => {
  try {
    const response = await fetch('/api/order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error submitting order:", error);
    throw error;
  }
};
