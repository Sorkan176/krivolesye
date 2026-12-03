import ProfileMenu from "../../components/ProfileMenu/ProfileMenu.tsx";
import {useLocation} from "react-router-dom";
import OrderHistory from "../../components/OrderHistory/OrderHistory.tsx";

function ProfileOrders() {
  const { pathname } = useLocation();

  return (
    <div className="profile">
      <ProfileMenu pathname={pathname}/>
      <OrderHistory/>
    </div>
  )
}

export default ProfileOrders;