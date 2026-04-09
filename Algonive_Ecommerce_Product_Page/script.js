const mainImage=document.getElementById("main-image");
const thumbnails=document.querySelectorAll(".thumb");
const colorButtons=document.querySelectorAll(".color-btn");
const sizeButtons=document.querySelectorAll(".size-btn");

let selectedColor="orange";
let selectedSize="S";

const productImages={
    orange:["Assets/orange-front.jpg","Assets/orange-back.jpg","Assets/orange-side.jpg","Assets/orange-detail.jpg"],
    white:["Assets/white-front.jpg","Assets/white-back.jpg","Assets/white-side.jpg","Assets/white-detail.jpg"],
    blue:["Assets/blue-front.jpg","Assets/blue-back.jpg","Assets/blue-side.jpg","Assets/blue-detail.jpg"]
};

thumbnails.forEach((thumb)=>{
    thumb.addEventListener("click",()=>{
        mainImage.src=thumb.src;
        thumbnails.forEach(t=>t.classList.remove("active"));
        thumb.classList.add("active");
    });
});

colorButtons.forEach((btn,index)=>{
    btn.addEventListener("click",()=>{
        colorButtons.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");

        selectedColor=index===0?"orange":index===1?"white":"blue";

        const images=productImages[selectedColor];

        mainImage.src=images[0];

        thumbnails.forEach((thumb,i)=>{
            thumb.src=images[i];
            thumb.classList.remove("active");
        });

        thumbnails[0].classList.add("active");
    });
});

sizeButtons.forEach(btn=>{
    btn.addEventListener("click",()=>{
        sizeButtons.forEach(b=>b.classList.remove("active"));
        btn.classList.add("active");
        selectedSize=btn.textContent;
    });
});

document.querySelector(".cart-btn").addEventListener("click",()=>{
    const quantity=document.getElementById("quantity").value;

    const cartItem={
        name:"Smiley Streetwear Oversized Tee",
        price:999,
        color:selectedColor,
        size:selectedSize,
        quantity:quantity,
        image:mainImage.src
    };

    localStorage.setItem("cartItem",JSON.stringify(cartItem));
    document.getElementById("cart-count").textContent=1;

    alert("Added to Cart!");
});

document.querySelector(".buy-btn").addEventListener("click",()=>{
    window.location.href="cart.html";
});

document.getElementById("submit-review").addEventListener("click",()=>{
    const name=document.getElementById("review-name").value;
    const rating=document.getElementById("review-rating").value;
    const text=document.getElementById("review-text").value;

    if(name && text){
        const container=document.getElementById("review-container");

        const newReview=document.createElement("div");
        newReview.classList.add("review-card");

        newReview.innerHTML=`
            <h4>${rating}</h4>
            <p>${text}</p>
            <span>- ${name}</span>
        `;

        container.appendChild(newReview);

        document.getElementById("review-name").value="";
        document.getElementById("review-text").value="";
    }
});