import "./ComingSoon.css";
import Button from "../Button/Button";

function ComingSoon({ title }) {
  return (
    <div className="coming-soon">
      <h2 className="coming-soon__title">Coming Soon!</h2>

      <p className="coming-soon__text">
        {title} is almost here.
        <br />
        Enter your email and we'll let you know the moment it's live.
      </p>

      <label className="coming-soon__label">Email</label>
      <input
        type="email"
        placeholder="Enter your email"
        className="coming-soon__input"
      />

      <Button type="button">Update me</Button>
    </div>
  );
}

export default ComingSoon;
