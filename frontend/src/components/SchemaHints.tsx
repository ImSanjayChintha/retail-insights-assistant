const SchemaHints = () => (
  <div style={{ fontSize: 13, color: "#555", marginBottom: 12 }}>
    <strong>Available dimensions:</strong>{" "}
    Date, Category, State, City, Fulfilment, Status, Amount  
    <br />
    <strong>Derived:</strong> Year, Month, Quarter (from order_date)
  </div>
);

export default SchemaHints;
