import './Profile.css';
import profile from "../../images/profile.png"

function Profile() {
  return (
    <div
      className="home-container"
      role="region"
      aria-label="Profile section"
    >
      <div
        className="content-grid"
        role="presentation"
      >
        <div
          className="text-content"
          aria-labelledby="greeting"
        >
          <h1
            id="greeting"
            aria-label="Introduction greeting"
          >
            Hi there, I'm Anusha
          </h1>
          <p aria-label="Professional summary">
            User Experience Designer with a curiosity for how everyday products affect human behavior. I believe in building intuitive, meaningful experiences that bring people and communities together.
          </p>
          <p aria-label="Background information">
            Highly adaptable Computer Science Engineer with expertise in delivering end-to-end solutions and strong project management skills. Proficient in UI/UX design and web development. Currently pursuing a Master of Science in Information Systems at Northeastern University, Silicon Valley.
          </p>
          <a
            href="https://drive.google.com/file/d/1UaHN2PAfN4DhP__q08sc7UOG05ElGq8B/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="resume-button"
            aria-label="Download or view resume"
          >
            View Resume
          </a>
        </div>
        <div
          className="profile-section"
          role="presentation"
        >
          <img
            src={profile}
            alt="A professional headshot in an oval frame showing a person wearing a dark green pleated top and brown leather crossbody strap, smiling warmly against a white background"
            aria-label="Profile picture"
          />
        </div>
      </div>
    </div>
  );
}

export default Profile;