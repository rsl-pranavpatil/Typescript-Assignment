const isValidDateFormat = (dob: string): boolean => {
  const regexPattern = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
  return regexPattern.test(dob);
};

const validateRequiredFields = (
  name: string,
  id: number,
  dateOfBirth: string,
): void => {
  if (!name || !id || !dateOfBirth) {
    throw new Error("Required fields (name, id, dateOfBirth) cannot be empty");
  }
};

export { isValidDateFormat, validateRequiredFields };
