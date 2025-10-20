import classnames from 'classnames';
import React from 'react';

import { IconButton, SettingChangeModal, Spinner, UploadPhotoModal } from '@common';
import { PenIcon } from '@common/icons';
import type { SettingModalItem } from '@common/modals';
import { useAppSelector } from '@redux';

import { Setting } from './Setting/Setting';

import styles from './SettingsPage.module.css';

export const SettingsPage = () => {
  const [isShowUploadPhotoModal, setIsShowUploadPhotoModal] = React.useState(false);
  const [selectedSetting, setSelectedSetting] = React.useState<SettingModalItem | null>(null);

  const { currentUser } = useAppSelector((state) => state.user);

  if (!currentUser) return <Spinner />;

  const photoURL = currentUser.photoURL!;

  return (
    <div className={classnames('page', styles.settings_container)}>
      <div className={styles.image_container}>
        <img aria-hidden src={photoURL} alt='photoURL' />
        <div>
          <IconButton
            icon={<PenIcon />}
            onClick={() => setIsShowUploadPhotoModal(!isShowUploadPhotoModal)}
          />
        </div>
      </div>
      <div className='card'>
        <ul className={styles.settings}>
          <li>
            <Setting label='User id' value={currentUser.id} />
          </li>
          {currentUser.email && (
            <li>
              <Setting label='Email' value={currentUser.email} />
            </li>
          )}
          {currentUser.name && (
            <li>
              <Setting
                label='Your name'
                value={currentUser.name}
                onClick={() => setSelectedSetting({ type: 'displayName', value: currentUser.name })}
              />
            </li>
          )}

          <li>
            <Setting
              label='City'
              value={currentUser.city ?? 'no data'}
              onClick={() => setSelectedSetting({ type: 'city', value: currentUser.city ?? '' })}
            />
          </li>
        </ul>
      </div>
      <UploadPhotoModal
        uid={currentUser.id}
        isShowing={isShowUploadPhotoModal}
        onClose={() => setIsShowUploadPhotoModal(false)}
      />
      <SettingChangeModal setting={selectedSetting} onClose={() => setSelectedSetting(null)} />
    </div>
  );
};
