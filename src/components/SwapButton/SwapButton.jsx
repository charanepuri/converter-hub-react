import { FaExchangeAlt } from "react-icons/fa";

import "./SwapButton.css";

function SwapButton({

onSwap

}){

return(

<div className="swap-container">

<button

className="swap-btn"

onClick={onSwap}

>

<FaExchangeAlt/>

</button>

</div>

)

}

export default SwapButton;