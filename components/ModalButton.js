'use client';
import { useModal } from './ModalProvider';

export default function ModalButton({ modal, children, ...props }) {
  const open = useModal();
  return (
    <button type="button" {...props} onClick={() => open(modal)}>
      {children}
    </button>
  );
}
