import React from 'react';
import { useForm } from 'react-hook-form';

import { Button, Input, ModalProps, Typography } from '@common';
import { citySchema, nameSchema } from '@utils/constants';
import { useAppSelector, useAppDispatch, updateCurrentUser, updateUser } from '@redux';
import { useUpdateDocumentMutation } from '@utils/firebase';

import styles from './SettingChangeModalContent.module.css';

export type SettingModalItem = {
  type: keyof Pick<User, 'city' | 'displayName' | 'phoneNumber'>;
  value: string;
};
interface SettingChangeModalContentProps extends Pick<ModalProps, 'onClose'> {
  setting: SettingModalItem;
}

const validateSchema = {
  city: citySchema,

  displayName: nameSchema,
  phoneNumber: nameSchema
};

export const SettingChangeModalContent: React.FC<SettingChangeModalContentProps> = ({
  setting,
  onClose
}) => {
  const dispatch = useAppDispatch();
  const { currentUser } = useAppSelector((state) => state.user);
  const updateDocumentMutation = useUpdateDocumentMutation({
    options: {
      onSuccess: (data) => {
        // Обновляем Redux состояние с новыми данными
        dispatch(updateCurrentUser(data));
        // Также обновляем пользователя в списке пользователей
        dispatch(updateUser({ userId: currentUser.id, userData: data }));
        onClose();
      }
    }
  });

  const { register, handleSubmit, formState } = useForm({
    defaultValues: { [setting.type]: setting.value },
    mode: 'onBlur'
  });

  const { isSubmitting, errors } = formState;
  const loading = isSubmitting || updateDocumentMutation.isLoading;

  return (
    <form
      className={styles.setting_modal}
      onSubmit={handleSubmit(async (values) =>
        updateDocumentMutation.mutate({
          collection: 'users',
          data: { [setting.type]: values[setting.type] },
          id: currentUser.id
        })
      )}
    >
      <Typography variant='sub-title'>Change your data</Typography>
      <Input
        {...register(setting.type, validateSchema[setting.type])}
        disabled={loading}
        error={errors[setting.type]?.message}
      />
      <Button variant='outlined' type='submit' loading={loading}>
        CHANGE
      </Button>

      <Button onClick={onClose} disabled={loading}>
        CANCEL
      </Button>
    </form>
  );
};
