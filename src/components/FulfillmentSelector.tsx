import {
  fulfillmentOptions,
  type FulfillmentOption,
  type FulfillmentSelection,
} from "../config/store.config";

import {
  Utensils,
  Hourglass,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

interface FulfillmentSelectorProps {
  value: FulfillmentSelection | null;
  onChange: (next: FulfillmentSelection) => void;
  maxTable: number;
}

const icons: Record<FulfillmentOption["icon"], LucideIcon> = {
  table: Utensils,
  queue: Hourglass,
  bag: ShoppingBag,
};

function FulfillmentSelector({
  value,
  onChange,
  maxTable,
}: FulfillmentSelectorProps) {
  const tables = Array.from({ length: maxTable }, (_, index) =>
    String(index + 1),
  );

  return (
    <div className="fulfillment">
      <div className="fulfillment__options">
        {fulfillmentOptions.map((option) => {
          const active = value?.mode === option.id;
          const Icon = icons[option.icon];
          return (
            <button
              key={option.id}
              type="button"
              className={`fulfillment-card${active ? " is-active" : ""}`}
              onClick={() =>
                onChange({
                  mode: option.id,
                  table: option.id === "mesa" ? value?.table : undefined,
                  name: option.id === "mesa" ? undefined : value?.name,
                })
              }
              aria-pressed={active}
            >
              <span className="fulfillment-card__icon" aria-hidden="true">
                <Icon size={20} />
              </span>
              <strong>{option.title}</strong>
              <small>{option.description}</small>
            </button>
          );
        })}
      </div>

      {value?.mode === "mesa" && (
        <div className="fulfillment__detail">
          <p className="fulfillment__label">¿En qué mesa estás?</p>
          <div className="table-grid">
            {tables.map((table) => (
              <button
                key={table}
                type="button"
                className={`table-chip${value.table === table ? " is-active" : ""}`}
                onClick={() => onChange({ ...value, table })}
                aria-pressed={value.table === table}
              >
                {table}
              </button>
            ))}
          </div>
        </div>
      )}

      {(value?.mode === "fila" || value?.mode === "llevar") && (
        <div className="fulfillment__detail">
          <label className="field">
            <span>
              {value.mode === "fila"
                ? "Nombre para llamarte en la fila"
                : "Nombre para tu pedido"}
            </span>
            <input
              type="text"
              value={value.name ?? ""}
              placeholder="Ej. Sam"
              maxLength={40}
              onChange={(event) =>
                onChange({ ...value, name: event.target.value })
              }
            />
          </label>
          <p className="fulfillment__helper">
            {value.mode === "fila"
              ? "Te avisamos cuando se desocupe una mesa o esté listo tu plato."
              : "Pasa por tu pedido cuando te llamemos."}
          </p>
        </div>
      )}
    </div>
  );
}

export default FulfillmentSelector;
