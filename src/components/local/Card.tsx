import React from 'react';
export const Card = ({ children, className = '', ...props }: any) => {
  return <div className={('shad-card ' + (className||'')).trim()} {...props}>{children}</div>;
};
export default Card;
