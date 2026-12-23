import Icon from "../Common/Icon";

const HeaderActions = () => {
  return (
   <div className="header-actions">
      <button className="create-btn">
        <Icon name="plus" size={22} />
        <span>Create</span>
      </button>

      <button className="notification-btn">
        <Icon name="bell" size={23} />
      </button>

      <img
        className="profile-img"
        src="/profile.jpg"
        alt="Profile"
      />
    </div>
  )
}

export default HeaderActions
