"use client";

import { Provider } from "react-redux";
import React, { useRef } from "react";
import { store } from "@/store/store";
import "@/slice/endpoints";
import { Store } from "@reduxjs/toolkit";
import { Toaster } from "react-hot-toast";

export const ColorModeContext = React.createContext({
  toggleColorMode: () => { },
});

export const Providers = ({ children }: { children: React.ReactNode }) => {
  const storeRef = useRef<Store | null>(null);
  if (!storeRef.current) {
    storeRef.current = store;
  }
  return (
    <Provider store={storeRef.current}>
      <Toaster position="top-center" />
      {children}
    </Provider>
  );
};
