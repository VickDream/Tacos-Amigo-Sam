import { motion } from "framer-motion";
import { storeConfig } from "../config/store.config";
// Iconos
import { MapPin, Clock, Banknote } from "lucide-react";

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
          <span className="brand__flame" aria-hidden="true">
            <motion.span
              className="brand__ember"
              animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            🌮
          </span>
          <div>
            <p className="brand__eyebrow">Taquería · Asada al carbón</p>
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
          animate={bump ? { scale: [1, 1.12, 1] } : { scale: 1 }}
          transition={{ duration: 0.4 }}
          aria-label={`Abrir mi orden, ${count} artículos`}
        >
          <span aria-hidden="true">🛒</span>
          <span className="cart-button__label">Mi orden</span>
          {count > 0 && <span className="cart-button__badge">{count}</span>}
        </motion.button>
      </div>

      <div className="store-header__info">
        <span className="pill">
          <MapPin /> {storeConfig.address}
        </span>
        <span className="pill pill--ghost">
          <Clock /> {storeConfig.hours}
        </span>
        <span className="pill pill--ghost">
          {" "}
          <Banknote />
          Cobro en persona
        </span>
      </div>
    </header>
  );
}

export default StoreHeader;
