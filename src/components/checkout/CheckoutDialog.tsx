import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Copy, X } from 'lucide-react';
import { useBasketStore } from '../../stores/basketStore.ts';
import { useUiStore } from '../../stores/uiStore.ts';
import { useModal } from '../../hooks/useModal.ts';
import { getProduct, getVariant } from '../../data/products.ts';
import { DELIVERY_ZONES, DEFAULT_ZONE_ID } from '../../config/shipping.ts';
import { isWhatsappConfigured } from '../../config/store.ts';
import { lineTotal, orderTotals } from '../../utils/pricing.ts';
import { formatMoney } from '../../utils/money.ts';
import { buildOrderMessage, whatsappUrl } from '../../utils/whatsapp.ts';
import { track } from '../../services/analytics.ts';
import { checkoutSchema, type CheckoutForm } from './schema.ts';

/**
 * Frontend-only COD checkout. Customer details live only in component state
 * (never written to LocalStorage). The order is NOT submitted to any server:
 * we prepare a WhatsApp message for the customer to send.
 */
export const CheckoutDialog = () => {
  const open = useUiStore((s) => s.checkoutOpen);
  const close = useUiStore((s) => s.closeCheckout);
  const lines = useBasketStore((s) => s.lines);
  const ref = useRef<HTMLDivElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const zone = DELIVERY_ZONES.find((z) => z.id === DEFAULT_ZONE_ID)!;
  const { register, handleSubmit, formState } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutSchema),
    mode: 'onTouched',
  });
  const onClose = () => {
    setMessage(null);
    setCopied(false);
    close();
  };
  useModal(ref, open, onClose);
  if (!open) return null;
  const t = orderTotals(lines, zone.charge);

  const onSubmit = (data: CheckoutForm) => {
    const msg = buildOrderMessage(lines, data, zone.charge);
    setMessage(msg);
    track('cod_request_prepared', { lines: lines.length, value: t.subtotal / 100 });
  };
  const wa = message ? whatsappUrl(message) : null;
  const copy = async () => {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  const err = (k: keyof CheckoutForm) => formState.errors[k]?.message;

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="modal" ref={ref} role="dialog" aria-modal="true" aria-labelledby="co-title">
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close checkout">
          <X size={18} />
        </button>
        <div className="checkout">
          <div>
            <p className="eyebrow">Checkout</p>
            <h2 id="co-title">{message ? 'Your order is ready' : 'Delivery details'}</h2>
            {lines.length === 0 ? (
              <p>Your basket is empty.</p>
            ) : message ? (
              <div style={{ display: 'grid', gap: 12 }}>
                <p className="alert ok" role="status">
                  Your order details are ready. Send your WhatsApp message to request order confirmation.
                </p>
                <pre className="msg-preview" aria-label="Order message preview">
                  {message}
                </pre>
                <div className="cta-row">
                  {wa ? (
                    <a
                      className="btn btn-whatsapp"
                      href={wa}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => track('whatsapp_order_click', { value: t.subtotal / 100 })}
                    >
                      Open WhatsApp to send
                    </a>
                  ) : null}
                  <button className="btn btn-dark" onClick={copy}>
                    {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? 'Copied' : 'Copy order details'}
                  </button>
                  <button className="btn btn-ghost" onClick={() => setMessage(null)}>
                    Edit details
                  </button>
                </div>
                {!wa && (
                  <p className="alert" role="note">
                    The Potatopia WhatsApp number has not been configured on this site yet, so the message cannot be
                    opened in WhatsApp automatically. Copy your order details and send them through the official
                    Potatopia channel.
                  </p>
                )}
                <p className="note">
                  Nothing has been charged or submitted. Potatopia confirms availability, delivery charge and final
                  total when they reply.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="form-grid">
                  <label className="field full" data-invalid={!!err('name')}>
                    Full name
                    <input autoComplete="name" {...register('name')} aria-invalid={!!err('name')} data-autofocus />
                    {err('name') && <span className="err">{err('name')}</span>}
                  </label>
                  <label className="field" data-invalid={!!err('phone')}>
                    Phone number
                    <input
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="01XXXXXXXXX"
                      {...register('phone')}
                      aria-invalid={!!err('phone')}
                    />
                    {err('phone') && <span className="err">{err('phone')}</span>}
                  </label>
                  <label className="field" data-invalid={!!err('district')}>
                    District / city
                    <input autoComplete="address-level2" {...register('district')} aria-invalid={!!err('district')} />
                    {err('district') && <span className="err">{err('district')}</span>}
                  </label>
                  <label className="field full" data-invalid={!!err('area')}>
                    Delivery area
                    <input autoComplete="address-level3" {...register('area')} aria-invalid={!!err('area')} />
                    {err('area') && <span className="err">{err('area')}</span>}
                  </label>
                  <label className="field full" data-invalid={!!err('address')}>
                    Complete delivery address
                    <textarea
                      rows={3}
                      autoComplete="street-address"
                      {...register('address')}
                      aria-invalid={!!err('address')}
                    />
                    {err('address') && <span className="err">{err('address')}</span>}
                  </label>
                  <label className="field full">
                    Order notes (optional)
                    <textarea rows={2} {...register('notes')} />
                  </label>
                </div>
                <p className="label" style={{ margin: '18px 0 8px' }}>
                  Payment method
                </p>
                <label className="pay-option">
                  <input type="radio" name="pay" defaultChecked readOnly /> Cash on Delivery
                </label>
                <button className="btn btn-red" type="submit" style={{ marginTop: 18, width: '100%' }}>
                  Prepare WhatsApp order
                </button>
                {!isWhatsappConfigured() && (
                  <p className="note" style={{ marginTop: 8 }}>
                    WhatsApp number not configured yet. You will be able to copy your order details.
                  </p>
                )}
              </form>
            )}
          </div>
          <div className="summary">
            <p className="label" style={{ marginTop: 0 }}>
              Order summary
            </p>
            {lines.map((l) => (
              <div
                key={l.key}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  padding: '10px 0',
                  borderBottom: '1px solid var(--border-color)',
                  fontSize: 14,
                }}
              >
                <span>
                  <strong>{l.kind === 'product' ? getProduct(l.productId)?.name : 'Custom 3-Pack'}</strong>
                  <br />
                  <span className="note">
                    {l.kind === 'product'
                      ? `${getVariant(l.productId, l.variantId)?.size} × ${l.quantity}`
                      : `${l.slots.map((s) => `${getProduct(s.productId)?.name} ${getVariant(s.productId, s.variantId)?.size}`).join(', ')} × ${l.quantity}`}
                  </span>
                </span>
                <strong>{formatMoney(lineTotal(l))}</strong>
              </div>
            ))}
            <div className="totals" style={{ marginTop: 14 }}>
              <div>
                <span>Subtotal</span>
                <span>{formatMoney(t.subtotal)}</span>
              </div>
              <div>
                <span>Delivery</span>
                <span>{t.delivery === null ? 'To be confirmed' : formatMoney(t.delivery)}</span>
              </div>
              <div className="grand">
                <span>Estimated total</span>
                <span>
                  {formatMoney(t.total)}
                  {t.delivery === null ? ' + delivery' : ''}
                </span>
              </div>
              <div>
                <span>Payment</span>
                <span>Cash on Delivery</span>
              </div>
            </div>
            <p className="note" style={{ marginTop: 14 }}>
              Prices are demonstration data. Your details are only used to build the message and are not stored on this
              device.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
