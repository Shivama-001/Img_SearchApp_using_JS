  
      //cnCWUM-vkm-c_lUfpJ3YCrIw3596CE7t_bp-coguXpI
      const accessKey = 'YnPT_kZbf-auF3UqHNbDxbDp4A_vsID7tWFY9XEWEcM';
      const searchForm = document.querySelector("form");
      const searchInput = document.querySelector(".search-input");
      const imagesContainer = document.querySelector(".images-container");
     const loadMoreBtn = document.querySelector('.loadMoreBtn')
      //YnPT_kZbf-auF3UqHNbDxbDp4A_vsID7tWFY9XEWEcM
      let page = 1;

      //security key  HglnugLi3KI2uePjUgTOia83NJDqvYAo8Tun3UvOIyY

      //Function to images using Unsplash

      const fetchImages = async (query, pageNo) => {

        try{


        if(pageNo === 1)
      {
        imagesContainer.innerHTML = "";

      }





        const url = `https://api.unsplash.com/search/photos/?query=${query}&per_page=28&page=${pageNo}&client_id=${accessKey}`;

        const response = await fetch(url);
        const data = await response.json();

        if(data.results.length > 0)
      {
        data.results.forEach(photo => {
                 // creating image div
          const imageElement = document.createElement('div');
          imageElement.classList.add('imageDiv')
          imageElement.innerHTML = `<img src="${photo.urls.regular}"></img>`


          //create Element
          const overlayElement = document.createElement('div');
          overlayElement.classList.add('overlay')

           //creating overlay Text
           const overlayText = document.createElement('h3')
           overlayText.innerText = `${photo.alt_description}`

           overlayElement.appendChild(overlayText)








          //appending element
          imageElement.appendChild(overlayElement)
          imagesContainer.appendChild(imageElement)

        });

        if(data.total_pages === pageNo)
        {
          loadMoreBtn.style.display = "none"
        }
        else{
          loadMoreBtn.style.display = "block"

        }

      }
      else{
        imagesContainer.innerHTML = `<h2>NO Image found</h2>`;
      }

}
catch(error){
  imagesContainer.innerHTML = `<h2>Failed to fetch Images</h2>`;
}

        // console.log(data);


      };



      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        //console.log(searchInput.value)

        const inputText = searchInput.value.trim();

        if (inputText !== "") {

          fetchImages(inputText,page);
        } else {
          imagesContainer.innerHTML = `<h2>Please enter a search query</h2>`;
          if(loadMoreBtn.style.display === "block")
        {
          loadMoreBtn.style.display = "none"
        }
        }
      });


      //adding Event Listener to Load More Button to fetch more images
         loadMoreBtn.addEventListener('click',()=>{
          fetchImages(searchInput.value.trim(), ++page)

         })
