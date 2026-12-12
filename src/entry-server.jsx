import React from 'react';
import { renderToString } from 'react-dom/server';
import BlackFridayPage from './black/BlackFridayPage.jsx';

// Usado só no build: gera o HTML das páginas para robôs que não executam JavaScript.
export function renderBlack() {
  return renderToString(<BlackFridayPage />);
}
