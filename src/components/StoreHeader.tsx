import { motion } from "framer-motion";
import { storeConfig } from "../config/store.config";
// Iconos
import { MapPin, Clock, Banknote, ShoppingBag, Flame } from "lucide-react";

interface StoreHeaderProps {
  count: number;
  bump: number;
  onOpenCart: () => void;
}

function StoreHeader({ count, bump, onOpenCart }: StoreHeaderProps) {
  return (
    <header className="store-header">
      <div className="store-header__top">
        <div className="brand">
          <div className="brand__logo-wrapper">
            <span className="brand__flame" aria-hidden="true">
              <motion.span
                className="brand__ember"
                animate={{ scale: [1, 1.25, 1], opacity: [0.65, 1, 0.65] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <img
                src="/imgs/taco-logo.jpg"
                alt="Logo Tacos Amigo Sam"
                className="brand__img"
              />
            </span>
            <span className="brand__flame-tag">
              <Flame size={12} /> Asada
            </span>
          </div>

          <div className="brand__texts">
            <div className="brand__eyebrow-box">
              <span className="brand__live-dot" />
              <p className="brand__eyebrow">Parrilla Nocturna · De Asada</p>
            </div>
            <h1 className="brand__name">
              {storeConfig.shortName}
              <span> Taquería</span>
            </h1>
          </div>
        </div>

        <motion.button
          type="button"
          className="cart-button"
          onClick={onOpenCart}
          whileTap={{ scale: 0.94 }}
          whileHover={{ scale: 1.04 }}
          animate={bump ? { scale: [1, 1.14, 1] } : { scale: 1 }}
          transition={{ duration: 0.35 }}
          aria-label={`Abrir mi orden, ${count} artículos`}
        >
          <span className="cart-button__shine" aria-hidden="true" />
          <ShoppingBag className="cart-button__icon" size={20} />
          <span className="cart-button__label">Mi orden</span>
          {count > 0 && <span className="cart-button__badge">{count}</span>}
        </motion.button>
      </div>

      <div className="store-header__info">
        <span className="pill pill--location">
          <MapPin size={16} />
          <span>{storeConfig.address}</span>
        </span>
        <span className="pill pill--time">
          <Clock size={16} />
          <span>{storeConfig.hours}</span>
        </span>
        <span className="pill pill--payment">
          <Banknote size={16} />
          <span>Cobro en persona</span>
        </span>
      </div>
    </header>
  );
}

export default StoreHeader;
