SELECT cust_nm, SUM(total_cents) FROM orders GROUP BY cust_nm;
