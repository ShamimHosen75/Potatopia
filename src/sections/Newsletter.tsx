import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { STORE } from '../config/store.ts';
import { FLAVOR_BY_ID } from '../data/flavors.ts';
import { CHIP_SPRITES, INGREDIENT_SPRITES } from '../data/ingredients.ts';
import { useReducedMotion } from '../hooks/useMedia.ts';

gsap.registerPlugin(ScrollTrigger);

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok' } | { kind: 'error'; msg: string };

export const Newsletter = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<State>({ kind: 'idle' });
  const enabled = !!STORE.newsletterEndpoint;
  const hero = FLAVOR_BY_ID['inferno-crunch'];

  useEffect(() => {
    if (reduced || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.nl-line', {
        yPercent: 110,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true },
      });
      gsap.to('.nl-visual', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, [reduced]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enabled) return;
    setState({ kind: 'sending' });
    try {
      const res = await fetch(STORE.newsletterEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setState({ kind: 'ok' });
    } catch (err) {
      setState({ kind: 'error', msg: err instanceof Error ? err.message : 'Request failed' });
    }
  };

  return (
    <div className="section newsletter" ref={ref} id="newsletter" data-nav-tone="dark" data-nav="story">
      <div>
        <p className="eyebrow">07 — Get on the list</p>
        <h2 style={{ overflow: 'hidden' }}>
          <span className="nl-line" style={{ display: 'block' }}>
            First dibs
          </span>
          <span className="nl-line" style={{ display: 'block' }}>
            on new
          </span>
          <span className="nl-line" style={{ display: 'block' }}>
            flavours.
          </span>
        </h2>
        <p style={{ maxWidth: 360, opacity: 0.8, lineHeight: 1.5, fontSize: 14 }}>
          The next crunch is coming. Be first in line for new Potatopia drops.
        </p>
        <form onSubmit={submit} aria-describedby="nl-note">
          <label htmlFor="nl-email" className="sr-only">
            Email address
          </label>
          <input
            id="nl-email"
            type="email"
            required
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={!enabled || state.kind === 'sending'}
          />
          <button className="send" type="submit" disabled={!enabled || state.kind === 'sending'} aria-label="Subscribe">
            <ArrowUpRight size={18} />
          </button>
        </form>
        <p id="nl-note" className="note" style={{ marginTop: 10 }} aria-live="polite">
          {!enabled &&
            'Newsletter sign-up opens soon. No newsletter service is connected yet, so nothing is collected.'}
          {state.kind === 'ok' && 'Thanks! Your sign-up was received by the newsletter service.'}
          {state.kind === 'error' && `Sorry, sign-up failed (${state.msg}). Please try again later.`}
        </p>
      </div>
      <div className="nl-visual" aria-hidden>
        <img className="bag" src={hero.images.front} alt="" />
        <img
          className="float"
          src={INGREDIENT_SPRITES.chilli}
          alt=""
          style={{ left: '12%', top: '18%', animationDelay: '-1s' }}
        />
        <img className="float" src={CHIP_SPRITES[0]} alt="" style={{ right: '10%', top: '12%' }} />
        <img
          className="float"
          src={CHIP_SPRITES[2]}
          alt=""
          style={{ left: '18%', bottom: '12%', width: 56, animationDelay: '-2s' }}
        />
        <img
          className="float"
          src={INGREDIENT_SPRITES['chilli-flake']}
          alt=""
          style={{ right: '18%', bottom: '20%', width: 50, animationDelay: '-3s' }}
        />
        <img
          className="float"
          src={CHIP_SPRITES[3]}
          alt=""
          style={{ right: '28%', top: '58%', width: 46, animationDelay: '-1.5s' }}
        />
      </div>
    </div>
  );
};
