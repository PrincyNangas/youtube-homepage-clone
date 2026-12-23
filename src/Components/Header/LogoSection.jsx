
import Icon from "../Common/Icon";

const LogoSection = () => {
  return (
    <div className="logo-section">
      <Icon name="menu"  size={30}/>

        <div className="label">
        <img
          src="/youtube_logo.png"
          alt="YouTube"
        />
      <div className="youtube-text">
    <span>YouTube</span>
    <sup>IN</sup>
  </div>
    </div>
    </div>
  );
};

export default LogoSection;
