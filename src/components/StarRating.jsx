
import { FaStar, FaRegStar } from 'react-icons/fa'



const StarRating = ({ rating, color }) => {
    return (
        <div>
            {[1, 2, 3, 4, 5].map((star) =>
                star <= rating
                    ?<FaStar size={30} color={color || "black"}/>
                    :<FaRegStar size={30} color={color || "black"}/>
            )}
        </div>
    )
}

export default StarRating