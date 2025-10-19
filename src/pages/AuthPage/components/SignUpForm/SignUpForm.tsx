import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { Button, Input } from '@common';
import { citySchema, emailSchema, nameSchema, passwordSchema, ROUTES } from '@utils/constants';
import { useRegisterWithEmailAndPasswordMutation } from '@utils/firebase';
import { useAppDispatch, setLoginStatus, setUser } from '../../../../redux';

import styles from '../../AuthPage.module.css';

interface SignUpFormValues extends User {
  email: string;
  password: string;
}

export const SignUpForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, formState, setError } = useForm<SignUpFormValues>();
  const registerWithEmailAndPasswordMutation = useRegisterWithEmailAndPasswordMutation({
    options: {
      onSuccess: (data) => {
        const user: User = {
          uid: data.user.uid,
          displayName: data.user.displayName || '',
          email: data.user.email || '',
          phoneNumber: null,
          photoURL: data.user.photoURL,
          pokemons: []
        };
        dispatch(setUser(user));
        dispatch(setLoginStatus(true));
        navigate(ROUTES.POKEMONS);
      },
      onError: (error) => {
        if (error.code === 'auth/email-already-in-use') {
          setError(
            'email',
            { type: 'custom', message: 'email already in use' },
            { shouldFocus: true }
          );
        }
      }
    }
  });

  const { isSubmitting, errors } = formState;
  const loading = isSubmitting || registerWithEmailAndPasswordMutation.isLoading;

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(({ password, ...user }) =>
        registerWithEmailAndPasswordMutation.mutate({ user, password })
      )}
    >
      <h1 className={styles.title}>Sign up</h1>
      <Input
        {...register('displayName', nameSchema)}
        disabled={loading}
        error={errors.displayName?.message}
        placeholder='name'
      />
      <Input
        {...register('email', emailSchema)}
        disabled={loading}
        error={errors.email?.message}
        placeholder='email'
      />
      <Input
        {...register('city', citySchema)}
        disabled={loading}
        error={errors.city?.message}
        placeholder='city'
      />
      <Input
        type='password'
        {...register('password', passwordSchema)}
        disabled={loading}
        error={errors.password?.message}
        placeholder='password'
      />

      <Button type='submit' variant='contained' loading={loading}>
        OK
      </Button>
    </form>
  );
};
