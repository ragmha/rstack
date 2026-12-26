# Order export

- R1: The export is CSV with the header row `id,customer,total`.
- R2: A field that contains a comma is wrapped in double quotes.
- R3: An export holds at most 500 orders. More than that throws `RangeError`.
- R4: Totals are written with two decimals.
- R5: The finance lead has approved the column order.
