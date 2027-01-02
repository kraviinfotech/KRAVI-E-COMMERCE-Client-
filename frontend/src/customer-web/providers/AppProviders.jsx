import React from 'react';
import { AppProvider } from '../context/AppContext';

export default function AppProviders({ children, value }) {
  return <AppProvider value={value}>{children}</AppProvider>;
}
