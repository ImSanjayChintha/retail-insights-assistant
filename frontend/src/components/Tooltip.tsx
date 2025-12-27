const Tooltip = ({ text }: { text: string }) => (
  <span title={text} style={{ cursor: "help", marginLeft: 6 }}>
    ℹ️
  </span>
);

export default Tooltip;
