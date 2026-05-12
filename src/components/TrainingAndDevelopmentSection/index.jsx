import './training.scss';

export default function TrainingAndDevelopmentSection() {
  return (
    <section className="training-section p-4 d-flex flex-column gap-2" aria-labelledby="training-title">
      <div style={{ fontSize: '2.5rem', opacity: 0.9 }} aria-hidden="true">🎓</div>
      <h3 className="fw-bold text-white mb-0" id="training-title">Training &amp; Development</h3>
      <p className="mb-0" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>
        Explore our Trainings and Development Courses Under Our Professionals
      </p>
      <button className="training-btn px-4 py-2 mt-2 align-self-start" type="button">
        View Courses
      </button>
    </section>
  );
}
