import { FaSellcast, FaUserCog } from 'react-icons/fa'
import MenuItem from './MenuItem'

const AdminMenu = () => {
  return (
    <>
      <MenuItem icon={FaUserCog} label='Manage Users' address='manage-users' />
      <MenuItem icon={FaSellcast} label='Seller Requests' address='seller-requests' />
    </>
  )
}

export default AdminMenu
