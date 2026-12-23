# Data Table

Compose Table with typed columns, row IDs, sorting, filtering, a column disclosure and paging. Support controlled and uncontrolled selection, a mixed page checkbox and select-all matching. Announce totals and show custom empty content. Keep both demos keyboard accessible with visible token focus styles.

In HTML configure each instance via its data-config JSON script. Use field keys for getRowId, accessor, sortValue and filter. Set dataTableOptions on the root before initialization for function overrides. For controlled selection listen for tx-selection-change and call setSelected with the accepted IDs.
