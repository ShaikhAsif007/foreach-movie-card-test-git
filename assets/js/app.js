var cl = console.log;


//https://image.tmdb.org/t/p/w500

let rating = vote =>{
	if(vote >= 7){
		return "success"
	}else if(vote >= 5 && vote < 7){
		return "warning"
	}else{
		return "danger"
	}
}

let result = "";

movies.forEach(movie=>{
	result+=`<div class="col-xs-12 col-md-4 col-lg-3 mb-3">
				     <div class="card">
					     <figure class="movieCard mb-0">
						 
						     <img src="https://image.tmdb.org/t/p/w500${movie.poster_path || movie.backdrop_path}" alt="${movie.title || movie.original_title}" title="${movie.title || movie.original_title}">
							 
							 <figcaption>
							      <div class="movieInfo">
								     <div class="row">
									      <div class="col-10"><h2>${movie.title || movie.original_title}</h2></div>
										  
										  <div class="col-2"><h3><span class="badge badge-${rating(movie.vote_average)}">${movie.vote_average}</span></h3></div>
									 </div>
								  </div>
								  <div class="overview">
								      <h3>${movie.title || movie.original_title}:</h3>
									  <p>${movie.overview}</p>
								  </div>
							 </figcaption>
						 </figure>
					 </div>
				 </div>`
})

document.getElementById("tmdbMovie").innerHTML = result;