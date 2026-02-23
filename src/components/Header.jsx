import React from 'react'
import Nav from './Nav'
import Util from './util'
import './styles/header.scss'
import {headerData} from '../util/header'
const Header = () => {
  const headerLogo= headerData.logo
  return (
    <header>
      <div className='inner'>
      <Nav/> 
      <h1 className='tit'>
        <a href={headerLogo.href}>
          <img src={headerLogo.src} alt={headerLogo.alt} />
        </a>
      </h1>
      <Util/>
      </div>
    </header>
  )
}

export default Header