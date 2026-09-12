import { useState } from 'react'
import './App.css'
import CustomerToolBar from './CustomerPage/CustomerToolBar'
import CustomerTable from './CustomerPage/CutomerTable'
import { customers } from './data/customers'

function App() {

  return (
    <>
     <CustomerToolBar/>  
     <CustomerTable  customers={customers}/> 
    </>
  )
}

export default App
