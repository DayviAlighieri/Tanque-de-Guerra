import React from 'react';
import Header from '../../components/Header/index';
import Nav from '../../components/Nav/index';
import styles from './layout.module.css';
import Main from '../../components/Main/main'
const Layout = ({ children }) => {
  return (
    <div className={styles.layout}>
      <Header />
      <Nav />
      <Main />
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
};

export default Layout;