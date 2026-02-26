import React from 'react'
import './styles/Instargram.scss'
import instar from '../util/instargram'

const Instargram = () => {
  return (
    <section className='instagram-section'>
      <div className='inner instar-inner'>
        <div className="t-wrap">
          <h2 className="tit">Instagram</h2>
          <p className="txt">@tocobo_official</p>
        </div>

        <ul className="instar-list">
          {instar.map((i) => (
            <li key={i.id}>
              <a 
                href={i.link}
                alt={i.alt}
                style={{ backgroundImage: `url(${i.image})` }}
              >{i.id}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Instargram