import React from 'react'; 

import ReactDom from 'react-dom/client'; 

import app from '/app';

const Idris = ReactDom.createRoot(document.getElementById("Idris"));

Idris.render(
  <App />
);