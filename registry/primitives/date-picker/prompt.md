# Date Picker

Build a responsive React control and matching standalone HTML version. Choose a departure or a complete date interval in an anchored calendar popover.

- The trigger keeps the last committed value while the calendar tracks a draft range.
- Enter opens the calendar at the current date. Arrows and Page Up or Down navigate before Enter selects.
- Escape discards an incomplete range and restores focus to the trigger. Reduced motion preserves all cues without movement.

Support initial dates, range mode, trigger label. Use only inherited --tx-* tokens, keep focus visible, and remove movement under reduced motion or data-motion="off". Isolate each instance.

Use Intl for localized labels and weekday order. Keep ISO values, mark today, respect inclusive bounds and skip unavailable days when navigating. Support locale, weekStartsOn, min, max and isDateDisabled(iso).
