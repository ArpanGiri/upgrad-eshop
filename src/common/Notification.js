import React from 'react';

function Notification({ message, type }) {
  return (
    <div className={`fixed top-20 right-4 z-50 px-6 py-3 rounded shadow-lg ${
      type === 'error' ? 'bg-red-500' : 'bg-green-500'
    } text-white`}>
      {message}
    </div>
  );
}

export default Notification;