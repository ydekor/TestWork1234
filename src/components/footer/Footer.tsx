'use client';

import React from 'react';
import { useAuth } from '@/store/useAuth';
import styles from './Footer.module.scss';

export const Footer = () => {
  const { user } = useAuth();
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <span>{year}</span>
        {user && <span className={styles.loggedAs}>Logged as {user.email}</span>}
      </div>
    </footer>
  );
};
