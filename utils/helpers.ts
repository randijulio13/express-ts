export const formatResponse = (
  success: boolean,
  data: any,
  message?: string
) => {
  return {
    success,
    data,
    message: message || (success ? "Success" : "Error"),
  };
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};
