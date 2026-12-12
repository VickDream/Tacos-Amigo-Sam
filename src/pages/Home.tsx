import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import CartDrawer from "../components/CartDrawer";
import CategoryTabs from "../components/CategoryTabs";
import ItemSheet from "../components/ItemSheet";
import MenuCard from "../components/MenuCard";
import OrderSheet from "../components/OrderSheet";
import StickyOrderBar from "../components/StickyOrderBar";
import StoreHeader from "../components/StoreHeader";
import SuccessTicket from "../components/SuccessTicket";
import { formatMoney, storeConfig } from "../config/store.config";
import { useMenu } from "../hooks/useMenu";
import { useOrder } from "../hooks/useOrder";
import type { MenuCategory, MenuItem } from "../types/menu";
// Iconos
import { MapPin, Clock, Banknote, PartyPopper } from "lucide-react";

function Home() {
  const order = useOrder();
  const { categories, items: allItems, getItemsByCategory } = useMenu();
  const [activeCategory, setActiveCategory] = useState<MenuCategory["id"]>(
    categories[0].id,
  );
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const category = categories.find((entry) => entry.id === activeCategory)!;
  const items = getItemsByCategory(activeCategory);

  const countsByCategory = useMemo(() => {
    const counts: Record<string, number> = {};
    order.lines.forEach((line) => {
      const item = allItems.find((entry) => entry.id === line.itemId);
      if (!item) return;
      counts[item.categoryId] = (counts[item.categoryId] ?? 0) + line.quantity;
    });
    return counts;
  }, [order.lines, allItems]);

  const showStickyBar = order.count > 0;

  return (
    <div className="store">
      <StoreHeader
        count={order.count}
        bump={order.bump}
        onOpenCart={order.openCart}
      />

      <motion.section
        className="events-banner events-banner--top"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <div className="events-banner__decor" aria-hidden="true" />
        <div className="events-banner__content">
          <span className="events-banner__badge">
            <PartyPopper size={18} /> Taquizas & Eventos Especiales
          </span>
          <h3>¡Invítanos a tu fiesta o a tus eventos!</h3>
          <p>
            Llevamos el auténtico sabor y la parrilla nocturna de{" "}
            <strong>Amigo Sam</strong> directo a tu fiesta, cumpleaños o
            reunión. ¡Arma tu paquete y cotiza sin compromiso!
          </p>
        </div>
        <motion.a
          href={`https://api.whatsapp.com/send?phone=${storeConfig.whatsappNumber}&text=${encodeURIComponent(
            "¡Hola Amigo Sam! Me gustaría cotizar un servicio de taquiza para un evento/fiesta.",
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="events-banner__btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
        >
          <span className="events-banner__btn-glow" />
          <span className="events-banner__btn-text">Cotizar por WhatsApp</span>
        </motion.a>
      </motion.section>

      <section className="hero-strip">
        <div className="hero-strip__copy">
          <p className="eyebrow">!Abierto Ahora¡</p>
          <h2>
            Tacos de asada
            <br />
            <span>directo de la plancha</span>
          </h2>
          <p>
            Arma tu pedido, personaliza cada taco y envíalo por WhatsApp. Pagas
            al llegar a caja.
          </p>
          <div className="hero-strip__stats">
            <span>
              <strong>{formatMoney(39)}</strong> desde
            </span>
            <span>
              <strong>{storeConfig.maxTable}</strong> mesas
            </span>
            {/*<span>
              <strong><CheckCircle2 /></strong> sin prepago
            </span>*/}
          </div>
        </div>
        <motion.div
          className="hero-strip__art"
          aria-hidden="true"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          {/*<Banknote />*/}
        </motion.div>
      </section>

      <CategoryTabs
        categories={categories}
        active={activeCategory}
        onChange={setActiveCategory}
        countsByCategory={countsByCategory}
      />

      <main className="menu">
        <header className="menu__head">
          <h3>{category.name}</h3>
          <p>{category.tagline}</p>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="menu-grid"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {items.map((item) => (
              <MenuCard key={item.id} item={item} onSelect={setSelectedItem} />
            ))}
          </motion.div>
        </AnimatePresence>

        <section className="store-foot">
          <h4>Pago y entrega</h4>
          <p>
            <Banknote /> Cobro en persona: paga en caja al terminar. Tu pedido
            se envía a la cocina por WhatsApp con folio y desglose completo.
          </p>
          <p>
            <MapPin /> {storeConfig.address}
          </p>
          <p>
            <Clock /> {storeConfig.hours}
          </p>
          <p className="store-foot__total">
            Total del pedido actual:{" "}
            <strong>{formatMoney(order.totals.subtotal)}</strong>
          </p>
        </section>
      </main>

      <StickyOrderBar
        count={order.count}
        subtotal={order.totals.subtotal}
        visible={showStickyBar && order.overlay === null && !selectedItem}
        onOpenCart={order.openCart}
      />

      <ItemSheet
        key={selectedItem?.id ?? "none"}
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAdd={order.addLine}
      />

      <CartDrawer
        open={order.overlay === "cart"}
        lines={order.lines}
        subtotal={order.totals.subtotal}
        hasPriceOnRequest={order.totals.hasPriceOnRequest}
        onClose={order.closeOverlay}
        onChangeQuantity={order.updateQuantity}
        onRemove={order.removeLine}
        onContinue={order.openOrder}
      />

      <OrderSheet
        open={order.overlay === "order"}
        lines={order.lines}
        subtotal={order.totals.subtotal}
        hasPriceOnRequest={order.totals.hasPriceOnRequest}
        fulfillment={order.fulfillment}
        onFulfillmentChange={order.setFulfillment}
        onClose={order.openCart}
        onComplete={order.completeOrder}
      />

      <SuccessTicket
        orderId={order.lastOrderId}
        onDismiss={order.dismissSuccess}
      />
    </div>
  );
}

export default Home;
