import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import HttpreqAxios from './HttpreqAxios.jsx'
import Parentrouting from '../routing/Parentrouting.jsx'
import Product from '../Activity/Product.jsx'
import {Provider}  from 'react-redux'
import {store} from './Store.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App/>
    </Provider>
  </StrictMode>,
)