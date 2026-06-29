import "./FormulaCard.css";

function FormulaCard({

input,

from,

result,

to

}){

return(

<div className="formula-card">

<h3>

Formula

</h3>

<p>

{input||0}

{" "}

{from}

=

{" "}

{result||0}

{" "}

{to}

</p>

</div>

)

}

export default FormulaCard;