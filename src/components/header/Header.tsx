'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import style from './Header.module.scss';
import { FaPhoneAlt } from 'react-icons/fa';
import { IoMdMail } from 'react-icons/io';
import { FaLocationDot } from 'react-icons/fa6';
import { IoMdPerson } from 'react-icons/io';
import { IoMdMenu, IoMdClose } from 'react-icons/io';
import { useAuth } from '@/store/useAuth';

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const router = useRouter();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = async () => {
    try {
      logout();
      router.push('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <div className={style.wrapper}>
      <div className={style.topbar}>
        <div className={style.container}>
          <span className={style.contactItem}>
            <FaPhoneAlt className={style.icon} />
            <a>+021-95-51-84</a>
          </span>
          <span className={style.contactItem}>
            <IoMdMail className={style.icon} />
            <a>shop@abelohost.com</a>
          </span>
          <span className={`${style.contactItem} ${style.hideOnMobile}`}>
            <FaLocationDot className={style.icon} />
            1734 Stonecoal Road
          </span>
          <div className={style.spacer}></div>

          {!user ? (
            <span className={style.contactItem}>
              <IoMdPerson className={style.icon} />
              <Link href="/login">Login</Link>
            </span>
          ) : (
            <span className={style.contactItem}>
              <IoMdPerson className={style.icon} />
              <span style={{ marginRight: 12 }}>
                {user.firstName} {user.lastName}
              </span>
              <button onClick={handleLogout} className={style.logoutButton}>
                Logout
              </button>
            </span>
          )}
        </div>
      </div>

      <header className={style.header} role="banner">
        <div className={style.headerWrap}>
          <Link href="/" className={style.logo}>
            <span>Abelohost Shop</span>
            <span className={style.dot}>.</span>
          </Link>

          <div className={style.headerRight}>
            <div className={style.ad} aria-hidden="true">
              600 × 70
            </div>

            <button
              className={style.menuButton}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <IoMdClose /> : <IoMdMenu />}
            </button>
          </div>
        </div>
      </header>

      <nav className={`${style.nav} ${menuOpen ? style.navOpen : ''}`} aria-label="Primary">
        <div className={style.container}>
          <ul id="primary-navigation" className={style.navList} role="list">
            <li>
              <a onClick={() => console.log('home')}>Home</a>
            </li>
            <li>
              <a>Hot Deals</a>
            </li>
            <li>
              <a>Categories</a>
            </li>
            <li>
              <a>Laptops</a>
            </li>
            <li>
              <a>Smartphones</a>
            </li>
            <li>
              <a>Cameras</a>
            </li>
            <li>
              <a>Accessories</a>
            </li>
          </ul>
        </div>
      </nav>

      {menuOpen && <button aria-hidden="true" className={style.overlay} onClick={closeMenu} />}

      <div className={style.divider} role="presentation"></div>
    </div>
  );
};
