import React from 'react';
import style from './appbar.module.css';
import { Link } from 'react-router';
const links = [
  {
    url: 'home',
    title: 'Home',
  },
  {
    url: 'students',
    title: 'Students',
  },
  {
    url: 'about',
    title: 'About',
  },
];
function Appbar() {
  return (
    <div className={style.appbar}>
      {links.map((link) => {
        return (
          <div>
            <Link to={'/' + link.url}>{link.title}</Link>
          </div>
        );
      })}
    </div>
  );
}

export default Appbar;
