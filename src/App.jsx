import React from 'react'
import Component from './Component'
import { Route, Routes } from 'react-router-dom'
import Privacy from './Privacy.jsx'
import Terms from './Terms.jsx'
import TermsAndSafety from './TermsAndSafety.jsx'
// import { Scroll } from 'lucide-react'
import ScrollToTop from './ScrollToTop.jsx'
import Checkout from './Checkout.jsx'

export default function App() {
  return (
    <>
    <ScrollToTop />
      <Routes>
        <Route path="/" element={
          <>
          <div className='overflow-x-hidden'>
          <Component />
          </div>
          </>
          } />
<Route path='/privacy' element={<Privacy />}/>
                <Route path='/terms' element={<Terms/>}/>
                                <Route path='/trust-safety' element={<TermsAndSafety />}/>
                                <Route path='/checkout' element={<Checkout />}/>
      </Routes>
    </>
  )
}
