CREATE TRIGGER orders_audit AFTER UPDATE ON orders
BEGIN
  INSERT INTO audit (order_id, was) VALUES (OLD.id, OLD.cust_nm);
END;
