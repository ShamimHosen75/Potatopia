import { useCallback, useState } from 'react';
import { Header } from './components/layout/Header.tsx';
import { Preloader } from './components/layout/Preloader.tsx';
import { Footer } from './components/layout/Footer.tsx';
import { BasketDrawer } from './components/basket/BasketDrawer.tsx';
import { BasketPill } from './components/basket/BasketPill.tsx';
import { QuickView } from './components/products/QuickView.tsx';
import { SearchDialog } from './components/products/SearchDialog.tsx';
import { CheckoutDialog } from './components/checkout/CheckoutDialog.tsx';
import { Toast } from './components/ui/Toast.tsx';
import { Hero } from './sections/Hero.tsx';
import { ProductStory } from './sections/ProductStory.tsx';
import { FlavorCollection } from './sections/FlavorCollection.tsx';
import { ThreePackBuilder } from './sections/ThreePackBuilder.tsx';
import { PickYourCrunch } from './sections/PickYourCrunch.tsx';
import { ChipsPouring } from './sections/ChipsPouring.tsx';
import { FAQ } from './sections/FAQ.tsx';
import { Newsletter } from './sections/Newsletter.tsx';
import { useProductStructuredData } from './hooks/useStructuredData.ts';

export const App = () => {
  const [ready, setReady] = useState(false);
  const onDone = useCallback(() => setReady(true), []);
  useProductStructuredData();
  return (
    <>
      <a href="#flavors" className="sr-only" style={{ position: 'absolute' }}>
        Skip to products
      </a>
      <Preloader onDone={onDone} />
      <Header />
      <main>
        <Hero ready={ready} />
        <ProductStory />
        <FlavorCollection />
        <ThreePackBuilder />
        <PickYourCrunch />
        <ChipsPouring />
        <FAQ />
        <section className="closing" aria-label="Newsletter and footer">
          <Newsletter />
          <Footer />
        </section>
      </main>
      <BasketPill />
      <BasketDrawer />
      <QuickView />
      <SearchDialog />
      <CheckoutDialog />
      <Toast />
    </>
  );
};
