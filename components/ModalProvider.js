'use client';
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ModalContext = createContext(() => {});
export const useModal = () => useContext(ModalContext);

/** One accessible dialog shared by every button on the page (native <dialog>). */
export default function ModalProvider({ children }) {
  const [content, setContent] = useState(null);
  const [sent, setSent] = useState(false);
  const ref = useRef(null);

  const open = useCallback((next) => {
    setSent(false);
    setContent(next);
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (content && !dialog.open) dialog.showModal();
    document.body.style.overflow = content ? 'hidden' : '';
  }, [content]);

  const close = () => ref.current.close();

  return (
    <ModalContext.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        className="modal"
        aria-labelledby="modal-title"
        onClose={() => setContent(null)}
        onClick={(e) => e.target === ref.current && close()}
      >
        {content && (
          <div className="modal-body">
            <button type="button" className="modal-close" onClick={close} aria-label="Close dialog">×</button>
            <h2 id="modal-title">{content.title}</h2>
            {content.text && <p>{content.text}</p>}
            {content.form && !sent && (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <label>Name<input name="name" required autoComplete="name" /></label>
                <label>Email<input name="email" type="email" required autoComplete="email" /></label>
                <label>Phone<input name="phone" type="tel" autoComplete="tel" /></label>
                <button type="submit" className="btn-solid">Request call</button>
              </form>
            )}
            {sent && <p role="status">Thanks! This is a demo, so your details were not sent or stored.</p>}
          </div>
        )}
      </dialog>
    </ModalContext.Provider>
  );
}
