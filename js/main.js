


const data = [
    {
        img: "./img/product1.png",
        title: "Barberton Daisy",
        text: "$119.00"
    },
    {
        img: "./img/product2.png",
        title: "Angel Wing Begonia",
        text: "$169.00",
    },
    {
        img: "./img/product3.png",
        title: "African Violet",
        text: "$199.00 ",
        text1: "$229.00"
    },
    {
        img: "./img/product4.png",
        title: "Beach Spider Lily",
        text: "$129.00"
    },
    {
        img: "./img/product5.png",
        title: "Blushing Bromeliad",
        text: "$139.00"
    },
    {
        img: "./img/product6.png",
        title: "Aluminum Plant",
        text: "$179.00"
    },
    {
        img: "./img/product7.png",
        title: "Bird's Nest Fern",
        text: "$99.00"
    },
    {
        img: "./img/product8.png",
        title: "Broadleaf Lady Palm",
        text: "$59.00"
    },
    {
        img: "./img/product9.png",
        title: "Chinese Evergreen",
        text: "$39.00"
    }
];

function addUser() {
    let result = "";

    data.forEach((product) => {
        result += `
        <li class="product__item">
            <img src="${product.img}" alt="" class="product__img">
            <h3 class="product__title">${product.title}</h3>
            <p class="product__text">${product.text}</p>
            <p class="product__text1">${product.text1 || ""}</p>
        </li>
        `;
    });

    document.getElementById("product__list").innerHTML = result;
}

addUser();



const data1 = [
    {
        img: "./img/section1.png",
        title: "SUMMER CACTUS & SUCCULENTS",
        text: " We are an online shop offering a wide range of cheap and trendy plants.",
        button : "Find More"
    },    
    {
        img: "./img/section2.png",
        title: "Styling Trends & much more",
        text: " We are an online plant shop offering a wide range of cheap and trendy plants",
        button : "Find More"

    },
    
];


const burger = document.getElementById("burger");
const nav = document.getElementById("headerlist");
burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    nav.classList.toggle("active");
});

// function adduser() {
//     let result = "";

//     data1.forEach((section) => {
//         result += `
//         <ul class="section__list">
//             <li class="section__item">
//                 <img src="${section.img}" alt="img" class="section__img">
//                 </li>
//                 <li class="section__item">
//                 <h4 class="section__title">${section.title}</h4>
//                 <p class="section__text">${section.text}</p>
//                 <button class="section__btn">Find More </button>   
//             </li>
//         </ul>
//         `;
//     });

//     document.getElementById("section__box").innerHTML = result;
// }

// adduser();


// const data2 = [
//     { img: "./img/adout/releted1.png", title: "Beach Spider Lily", text: "$129.00" },
//     { img: "./img/adout/releted2.png", title: "Blushing Bromeliad", text: "$139.00" },
//     { img: "./img/adout/releted3.png", title: "Aluminum Plant", text: "$179.00" },
//     { img: "./img/adout/releted4.png", title: "Bird's Nest Fern", text: "$99.00" },
//     { img: "./img/adout/releted5.png", title: "Chinese Evergreen", text: "$39.00" },
// ];

// function renderRelatedProducts() {
//     let result = "";

//     data2.forEach((product) => {
//         result += `
//         <li class="releted__item">
//             <img src="${product.img}" alt="" class="releted__img">
//             <h3 class="releted__title">${product.title}</h3>
//             <p class="releted__text">${product.text}</p>
//         </li>
//         `;
//     });

//     document.getElementById("releted__list").innerHTML = result;
// }

// renderRelatedProducts();















// let number = document.getElementById("number");
// let ayir = document.getElementById("ayir");
// let reset = document.getElementById("reset");
// let qushish = document.getElementById("qushish");

// let count = 0;

// qushish.addEventListener("click", function() {
//     count++;
//     number.innerText = count;
// });

// ayir.addEventListener("click", function() {
//     count--;
//     number.innerText = count;
// });

// reset.addEventListener("click", function() {
//     count = 0;
//     number.innerText = count;
// });