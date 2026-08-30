import React from 'react';
import { Link } from 'react-router-dom';

function Button({ children, variant = 'primary', to, onClick, type = 'button', className = '', ...props }) {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  const finalClass = `${baseClass} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={finalClass} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={finalClass} {...props}>
      {children}
    </button>
  );
}

export default Button;
