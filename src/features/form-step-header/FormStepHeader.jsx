import BackButton from '../../assets/icons/back-button.svg';
import './FormStepHeader.css';
function FormStepHeader({
    title,
    onBack,
    showBack = true,
}) {
    return (
        <div className="form-step__header">
            {showBack ? (
                          <button
                            type="button"
                            className="back-button"
                            aria-label="Go to previous step"
                            onClick={onBack}
                          >
                            <img src={BackButton} alt="Back button icon" />
                          </button>
            ) : (
                <span className="back-placeholder"></span>
            )}

            <h2>{title}</h2>

            <span></span>
        </div>
    )
}

export default FormStepHeader;