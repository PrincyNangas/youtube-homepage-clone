import Icon from "./Icon";


const Button = ({ text, icon: IconComponent, className = "", onClick }) => {
  return (
    <button className={className} onClick={onClick}>
      {IconComponent && <IconComponent size={20} />}
      <span>{text}</span>
    </button>
  );
};

export default Button;
