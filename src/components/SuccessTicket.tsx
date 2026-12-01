import { AnimatePresence, motion } from "framer-motion";

interface SuccessTicketProps {
  orderId: string | null;
  onDismiss: () => void;
}

function SuccessTicket({ orderId, onDismiss }: SuccessTicketProps) {
  return (
    <AnimatePresence>
      {orderId && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label="Pedido enviado"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modal__panel modal__panel--success"
            initial={{ y: 30, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
          >
            <motion.div
              className="success-icon success-icon--img"
              initial={{ scale: 0.4, rotate: -18 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
            >
              <img
                src="/imgs/taco-logo.jpg"
                alt="Taco"
                className="success-img"
              />
            </motion.div>
            <h2>¡Pedido enviado!</h2>
            <p>
              Tu pedido <strong>{orderId}</strong> se abrió en WhatsApp. Envíalo
              y pasa a pagar en caja.
            </p>
            <p className="success-hint">
              Recuerda: el cobro es en persona. Si pediste Corte del Día, el
              precio se confirma al pesar el corte.
            </p>
            <button
              type="button"
              className="btn btn--primary btn--block"
              onClick={onDismiss}
            >
              Volver al menú
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SuccessTicket;
