const StatCard = ({ label, value }) => (
  <div className="col-md-4 mb-3">
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="text-muted">{label}</h6>
        <h3>{value}</h3>
      </div>
    </div>
  </div>
);

export default StatCard;
