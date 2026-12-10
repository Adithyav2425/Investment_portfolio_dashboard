function SummaryCard(props) {
  return (
    <div className="summary-card">
      <p className="summary-title">{props.title}</p>
      <h2 className={"summary-value " + (props.tone || "")}>{props.value}</h2>
      {props.note && <p className="summary-note">{props.note}</p>}
    </div>
  );
}

export default SummaryCard;