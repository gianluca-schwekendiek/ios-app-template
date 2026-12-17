import type { confirmDestructive as nativeConfirm } from './confirm';

/** react-native-web implementiert Alert nicht, daher der Browser-Dialog. */
export const confirmDestructive: typeof nativeConfirm = ({ title, message, onConfirm }) => {
  if (window.confirm(`${title}\n\n${message}`)) onConfirm();
};
