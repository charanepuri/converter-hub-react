import "./ActionButtons.css";

function ActionButtons({

onCopy,

onClear

}){

return(

<div className="actions">

<button

onClick={onCopy}

>

Copy

</button>

<button

onClick={onClear}

>

Clear

</button>

</div>

)

}

export default ActionButtons;