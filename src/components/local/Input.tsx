import React from 'react';
export const Input = React.forwardRef<HTMLInputElement, any>(({ className='', ...props }, ref) => {
  return <input ref={ref} className={"input-base " + (className||'')} {...props} />;
});
Input.displayName = 'Input';
export default Input;
