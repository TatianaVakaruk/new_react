import React from 'react';
import Products from './Products.jsx';
import Home from './Home.jsx'; 
import {  BrowserRouter, Link, Route } from 'react-router-dom';

const App = () => {
  return (
    <div className="page">
      <BrowserRouter>
       <ul class="navigation">
        <li class="navigation__item"><Link to='/' >Home</Link></li>
        <li class="navigation__item"><Link to='/products'>Products</Link></li>
       </ul>
       <Route path='/' exact><Home /></Route>
       <Route path='/products' component={Products} />
      </BrowserRouter>
    </div>
  );
}
export default App;
