
import React, { useEffect, useState } from 'react';

interface MessagePopupProps {
  message: string | null;
  type: 'success' | 'error';
}

const MessagePopup: React.FC<MessagePopupProps> = ({ message, type }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [message]);

  if (!message) return null;

  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';

  return (
    <div
      className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out ${
        visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
      }`}
    >
      <div className={`${bgColor} text-white text-2xl sm:text-4xl font-bold py-4 px-8 rounded-full shadow-2xl`}>
        {message}
      </div>
    </div>
  );
};

export default MessagePopup;
