export const generateQueryString = (
  parameters: Record<string, string | number | boolean | (string | number)[]>,
) => {
  const queryStringArray = [];
  
  for (const key in parameters) {
    const value = parameters[key];
    
    // Handle array values
    if (Array.isArray(value)) {
      value.forEach(item => {
        if (item !== '') {
          queryStringArray.push(`${key}=${encodeURIComponent(item)}`);
        }
      });
    } 
    // Handle non-array values
    else if (value !== '') {
      queryStringArray.push(`${key}=${encodeURIComponent(value as string | number)}`);
    }
  }
  
  return `${queryStringArray.join('&')}`;
};