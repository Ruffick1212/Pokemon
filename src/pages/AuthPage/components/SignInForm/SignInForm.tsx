import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { Button, Input } from '@common';
import { emailSchema, passwordSchema, ROUTES } from '@utils/constants';
import { useLogInWithEmailAndPasswordMutation } from '@utils/firebase';
import { useAppDispatch, setLoginStatus, setUser } from '../../../../redux';

import styles from '../../AuthPage.module.css';

interface SignInFormValues {
  email: string;
  password: string;
}

export const SignInForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { register, handleSubmit, formState } = useForm<SignInFormValues>({ mode: 'onBlur' });
  const logInWithEmailAndPassword = useLogInWithEmailAndPasswordMutation({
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
      }
    }
  });

  const { isSubmitting, errors } = formState;
  const loading = isSubmitting || logInWithEmailAndPassword.isLoading;

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit(async ({ password, email }) =>
        logInWithEmailAndPassword.mutate({
          email,
          password
        })
      )}
    >
      <h1 className={styles.title}>Login</h1>
      <Input
        {...register('email', emailSchema)}
        disabled={loading}
        placeholder='email'
        error={errors.email?.message}
      />
      <Input
        type='password'
        {...register('password', passwordSchema)}
        disabled={loading}
        placeholder='password'
        error={errors.password?.message}
      />

      <Button type='submit' variant='contained' loading={loading}>
        OK
      </Button>
    </form>
  );
};
