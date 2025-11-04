import React from 'react';
export const Button = ({ children, className = '', tilt=false, ...props }: any) => {
  const base = 'neon-btn ' + (className || '');
  if(tilt){
    return <div className="tilt-3d" style={{display:'inline-block'}}><button className={base} {...props}>{children}</button></div>;
  }
  return <button className={base} {...props}>{children}</button>;
};
export default Button;
