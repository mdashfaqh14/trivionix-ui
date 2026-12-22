# Calendar

Build a responsive React control and matching standalone HTML version. Navigate a month grid and mark one field date or a complete interval.

- The month heading announces navigation while a single tab stop follows the active date.
- Arrows travel by day or week. Home and End visit week boundaries, Page Up and Page Down change months, and Enter chooses a date.
- UTC date arithmetic keeps the grid stable across time zones. Reduced motion removes the press transition.

Support initial ISO date, selection mode, selected dates. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.

Use Intl for localized labels and weekday order. Keep ISO values, mark today, respect inclusive bounds and skip unavailable days when navigating. Support locale, weekStartsOn, min, max and isDateDisabled(iso).
