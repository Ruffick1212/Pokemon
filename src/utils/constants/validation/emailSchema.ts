import { maxLength, minLength, patterEmail, required } from './rules';

export const emailSchema = {
  required,
  minLength: minLength(5),
  maxLength: maxLength(50),
  pattern: patterEmail
};
