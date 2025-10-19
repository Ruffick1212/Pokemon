import React from 'react';
import { useNavigate } from 'react-router-dom';

import { Button, Divider, GoogleButton } from '@common';
import { ROUTES } from '@utils/constants';
import { useLogInWithGoogleMutation } from '@utils/firebase';
import { useAppDispatch, setLoginStatus, setUser } from '../../redux';

import { SignInForm } from './components/SignInForm/SignInForm';
import { SignUpForm } from './components/SignUpForm/SignUpForm';

import styles from './AuthPage.module.css';

export const AuthPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] = React.useState(false);

  const { mutate: logInWithGoogleMutate } = useLogInWithGoogleMutation({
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

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <div className={styles.images_container}>
          <div className={styles.logo} />
          <div className={styles.cover} />
        </div>

        <div className={styles.content}>
          <div className={styles.form_container}>
            {!isSignUp && <SignInForm />}
            {isSignUp && <SignUpForm />}
            <Button variant='text' onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? 'already have account' : 'create new account'}
            </Button>
          </div>

          <div className={styles.authWith_container}>
            <Divider title='OR' />
            <GoogleButton onClick={() => logInWithGoogleMutate({})}>Login with GOOGLE</GoogleButton>
          </div>
        </div>
      </div>
    </section>
  );
};
