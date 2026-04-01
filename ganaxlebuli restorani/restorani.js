fetch("https://restaurant.stepprojects.ge/api/Products/GetAll")
  .then(function (response) {
    return response.json();
  })
  .then(function (products) {
    var itemsPerLoad = 6;
    var currentIndex = 0;

    function loadProducts() {
      var nextItems = products.slice(currentIndex, currentIndex + itemsPerLoad);

      nextItems.forEach(function (product) {
        var col = document.createElement("div");
        col.className = "col-md-4 col-12 ";
        col.style.marginTop = "100px";

        var card = document.createElement("div");
        card.className = "card p-3";

        var img = document.createElement("img");
        img.src = product.image;
        img.className = "w-100";

        var name = document.createElement("h5");
        name.textContent = product.name;

        var price = document.createElement("h3");
        price.textContent = "$" + product.price;
        price.className =
          "bg-warning text-white px-3 py-1 rounded d-inline-block jaro";

        var btn = document.createElement("button");
        btn.className = "btn btn-warning mt-2";
        btn.innerText = "Add to cart";
        var div =document.createElement("div")
        

        div.appendChild(card)
         div.appendChild(btn)
        card.appendChild(img);
        
        card.appendChild(name);
        card.appendChild(price);
     

        card.style.borderColor = "#ffc107";
        card.style.backgroundColor = "black";
        col.appendChild(card);
        card.style.color="#ffc107"
        

        document.getElementsByClassName("row")[0].appendChild(col);
        card.addEventListener("mouseenter", function () {
          card.style.marginTop = "-50px";
          card.style.backgroundColor = "#ffc107";
          btn.style.backgroundColor = "black";
          btn.style.color = "white";
          name.style.color = "black";
          card.style.boxShadow = "0 50px 50px rgba(255, 193, 7, 0.6)";
          btn.style.transition ="2s"
          btn.style.color ="#ffc107"
          card.style.transition="1.5s"
          this.children[2].setAttribute("style", "color:black!important");
          btn.style.transition= "2s"
          
        });
        card.addEventListener("mouseleave", function () {
          card.style.margin = "0";
          card.style.backgroundColor = "white";
          btn.style.backgroundColor = "#ffc107";
          name.style.color = "#2b2b2a";
          card.style.boxShadow = "0 0px 0px rgba(255, 193, 7, 0.6)";
          card.style.backgroundColor = "black";
          card.style.borderColor = "#ffc107";
          this.children[2].setAttribute("style", "color:white!important");
          btn.style.backgroundColor ="black"
          btn.style.color =" black"
          btn.style.border ="1px solid black"
          card.color="#ffc107"
          
          
        });
      });

      currentIndex += itemsPerLoad;

      if (currentIndex >= products.length) {
        document.getElementById("loadMore").style.display = "none";
      }
    }

    loadProducts();

    document.getElementById("loadMore").addEventListener("click", loadProducts);
  });
