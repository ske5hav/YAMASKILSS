
import { useContext } from 'react';
import { MyStoreContext } from '../context/Mystore';

// ==========================================
// CUSTOM HOOK FOR CENTRAL ERP STORE
// ==========================================

export default function useMyStore() {

  // Access central ERP data and functions
  const ctx = useContext(MyStoreContext);

  // Ensure the hook is used inside MyStoreProvider
  if (!ctx) {
    throw new Error(
      'useMyStore must be used inside <MyStoreProvider>'
    );
  }

  // Return complete ERP store data
  return ctx;
}
