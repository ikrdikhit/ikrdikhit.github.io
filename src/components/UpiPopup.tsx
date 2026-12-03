import { useState } from 'react';
import { PiCopy } from 'react-icons/pi';
import { copyText } from '../lib/clipboard';
import BasePopup from './BasePopup';

interface UpiPopupProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function UpiPopup({ id, isOpen, onClose }: UpiPopupProps) {
  const [message, setMessage] = useState('');
  const [hasOpened, setHasOpened] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  async function copyId() {
    try {
      await copyText(id);
      setMessage('UPI ID copied');
    } catch {
      setMessage('Select the UPI ID to copy it manually.');
    }
  }

  return (
    <BasePopup
      isOpen={isOpen}
      ariaLabel="Pay with UPI"
      onClose={() => {
        setMessage('');
        onClose();
      }}
      className="p-6 sm:p-8"
    >
      <h2 className="text-3xl font-serif italic pr-10 mb-2">Pay with UPI</h2>
      <p className="text-t-muted mb-5">Scan the QR code with your UPI app or copy the UPI ID.</p>
      <div className="grid place-items-center min-h-52">
        {(isOpen || hasOpened) && !imageFailed && (
          <img
            src="/upi-qr.svg"
            className="w-full max-w-56 aspect-square rounded-xl bg-white"
            width={224}
            height={224}
            alt="QR code for UPI payment"
            onLoad={() => setHasOpened(true)}
            onError={() => {
              setImageFailed(true);
              setHasOpened(true);
            }}
          />
        )}
        {imageFailed && (
          <p className="text-t-muted text-sm">
            The QR code is unavailable. You can still use the UPI ID.
          </p>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-raised p-3">
        <div className="min-w-0">
          <p className="text-t-muted text-sm">UPI ID</p>
          <code className="select-all break-all">{id}</code>
        </div>
        <button type="button" className="site-control" onClick={copyId}>
          <PiCopy aria-hidden="true" /> Copy UPI ID
        </button>
      </div>
      <p role="status" className="min-h-5 mt-2 text-sm text-t-muted">
        {message}
      </p>
    </BasePopup>
  );
}
