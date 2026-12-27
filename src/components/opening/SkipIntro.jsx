export default function SkipIntro({ onSkip, buttonRef }) {
  return (
    <button ref={buttonRef} className="skip-intro" type="button" onClick={onSkip}>
      Skip Intro <span aria-hidden="true">↗</span>
    </button>
  );
}
