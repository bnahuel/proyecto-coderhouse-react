const CartWidget = () => {
  return (
    <div style={{ position: "relative", display: "inline-block" }}>

      <span style={{ fontSize: "30px" }}>🛒</span>
      
      <span
        style={{
          position: "absolute",
          top: "-8px",
          right: "-8px",
          backgroundColor: "red",
          color: "white",
          borderRadius: "50%",
          padding: "2px 6px",
          fontSize: "13px",
          fontWeight: "bold"
        }}
      >
        24
      </span>
    </div>
  );
};

export default CartWidget;