import './training.scss';
import TrainingIllustration from '../../assets/images/training-developement.png';

export default function TrainingAndDevelopmentSection({ onNavigate }) {
  return (
    <section className="training-section section-card h-100 d-flex flex-column align-items-center text-center text-white" aria-labelledby="training-title">
      <h3 className="fw-bold mb-3" id="training-title">Training &amp; Development</h3>
      <img
        src={TrainingIllustration}
        alt=""
        aria-hidden="true"
        className="training-illustration"
        loading="lazy"
      />
      <p className="training-desc mt-3 mb-0">
        Explore our Trainings and Development Courses Under Our Professionals
      </p>
      <button className="btn-white px-lg-4 px-3 py-2 mt-lg-4 mt-3" type="button" onClick={() => onNavigate('training')}>
        View Courses
      </button>
    </section>
  );
}
