import React from 'react';
import PropTypes from 'prop-types';
import clsx from 'clsx';

export const Card = ({
  children,
  className = '',
  hoverEffect = false,
  padding = 'medium',
  ...props
}) => {
  const paddingClasses = {
    none: 'p-0',
    small: 'p-4',
    medium: 'p-6',
    large: 'p-8'
  };

  return (
    <div
      className={clsx(
        'bg-white rounded-lg shadow-sm border border-gray-200',
        paddingClasses[padding],
        hoverEffect && 'hover:shadow-md hover:border-gray-300 transition-all',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

Card.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  hoverEffect: PropTypes.bool,
  padding: PropTypes.oneOf(['none', 'small', 'medium', 'large']),
};