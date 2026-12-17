import { useParams } from "react-router-dom"
import { salons } from "../data/salons";

const SalonDetailsPage = () => {
// - useParams import karo.
// - salonId retrieve karo.
// - salons array mein matching salon find karo.
// - Matching salon ka name render karo.
// - Salon na mile toh Salon not found render karo.
const {salonId} = useParams();
const response = salons.find((salon) => salon.id === Number(salonId));

  return (
    <div><h1>Salone detail page</h1>
    {response ? <p>Salon Found</p> : <p>Salon Not Found</p>}
    </div>
  )
}

export default SalonDetailsPage