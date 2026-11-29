import { motion } from "framer-motion";
import { formatMoney } from "../config/store.config";
import type { MenuOption, OptionGroup } from "../types/menu";

interface OptionGroupFieldProps {
  group: OptionGroup;
  selected: string[];
  onToggle: (optionId: string) => void;
}

const optionPriceLabel = (
  option: MenuOption,
  group: OptionGroup,
): string | null => {
  const price = (option.price ?? 0) * (group.multiplier ?? 1);
  if (price <= 0) return null;
  const suffix = group.multiplierLabel ? ` ${group.multiplierLabel}` : "";
  return `+${formatMoney(price)}${suffix}`;
};

const isMulti = (group: OptionGroup): boolean =>
  group.kind === "checkbox" || group.kind === "proteinas";

function OptionGroupField({
  group,
  selected,
  onToggle,
}: OptionGroupFieldProps) {
  const multi = isMulti(group);
  const pick = group.pick ?? 1;
  const complete =
    group.kind === "proteinas"
      ? selected.length === pick
      : group.required
        ? selected.length > 0
        : true;

  return (
    <fieldset className="option-group">
      <legend className="option-group__legend">
        <span className="option-group__title">
          {group.label}
          {group.required && (
            <span className="required-dot" title="Obligatorio" />
          )}
        </span>
        {group.kind === "proteinas" ? (
          <span
            className={`option-group__counter${complete ? " is-complete" : ""}`}
          >
            {selected.length}/{pick}
          </span>
        ) : (
          group.hint && <span className="option-group__hint">{group.hint}</span>
        )}
      </legend>

      {group.kind === "proteinas" && group.hint && (
        <p className="option-group__hint option-group__hint--block">
          {group.hint}
        </p>
      )}

      <div className={`option-grid option-grid--${multi ? "multi" : "single"}`}>
        {group.options.map((option) => {
          const active = selected.includes(option.id);
          const priceLabel = optionPriceLabel(option, group);
          return (
            <motion.button
              key={option.id}
              type="button"
              className={`option-chip${active ? " is-active" : ""}`}
              onClick={() => onToggle(option.id)}
              aria-pressed={active}
              whileTap={{ scale: 0.96 }}
            >
              <span
                className={`option-chip__mark option-chip__mark--${multi ? "multi" : "single"}`}
              >
                {active ? "✓" : ""}
              </span>
              <span className="option-chip__label">{option.label}</span>
              {priceLabel && (
                <span className="option-chip__price">{priceLabel}</span>
              )}
            </motion.button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default OptionGroupField;
