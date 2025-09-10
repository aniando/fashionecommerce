import React, { ReactNode } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  loading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', loading = false, ...props }) => {
  const baseClasses = 'px-6 py-2 rounded-md font-semibold text-white transition-all duration-300 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed';

  const variantClasses = {
    primary: 'bg-primary hover:bg-primary-dark focus:ring-primary disabled:bg-primary/75',
    secondary: 'bg-secondary hover:bg-secondary-dark focus:ring-secondary disabled:bg-secondary/75',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white disabled:opacity-50',
    danger: 'bg-red-500 hover:bg-red-600 focus:ring-red-500 disabled:bg-red-500/75',
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} disabled={loading || props.disabled} {...props}>
      {loading ? 'Loading...' : children}
    </button>
  );
};

export default Button;
