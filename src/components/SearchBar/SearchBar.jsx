import "./SearchBar.css";

function SearchBar({

search,

setSearch

}){

return(

<div className="search-box">

<input

value={search}

onChange={(e)=>setSearch(e.target.value)}

placeholder="Search converters..."

/>

</div>

)

}

export default SearchBar;