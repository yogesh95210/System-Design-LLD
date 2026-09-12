import React from 'react'
import './CustomerToolBar.css'

function CustomerToolBar() {
  return (
    <div className='customer-toolbar'>
        <input
            type='text'
            className='customer-toolbar__input'
            placeholder="Search customers..."
        />
        <button className='customer-toolbar__button'>Search</button>
    </div>
  )
}

export default CustomerToolBar