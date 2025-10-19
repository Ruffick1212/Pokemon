import { maxLength, minLength, required } from './rules';

export const passwordSchema = {
  required,
  minLength: minLength(6),
  maxLength: maxLength(50)
};
