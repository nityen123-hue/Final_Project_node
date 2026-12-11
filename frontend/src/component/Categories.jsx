import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./ui/Categories.css";


const blocks = [
  {
        img: "https://dellstatic.luroconnect.com/media/catalog/product/cache/74ae05ef3745aec30d7f5a287debd7f5/n/o/notebook-alienware-18-aa18250-area-51-new_listing_1_1.png",
    links: [
      "Clothing And Accessories",
      "Computers And Printers",
      "Food And Gift Baskets",
      "Furniture",
      "Gift Cards And Tickets",
      "Goods For Children",
      "Health And Beauty",
    ],
  },
  {
    img: "https://img.magnific.com/free-photo/portrait-happy-smiling-woman-standing-square-sunny-summer-spring-day-outside-cute-smiling-woman-looking-you-attractive-young-girl-enjoying-summer-filtered-image-flare-sunshine_231208-6734.jpg?semt=ais_hybrid&w=740&q=80",
    links: [
      "Home And Decor",
      "Jewelry",
      "Office Products",
      "Pet Supplies",
      "Sale",
      "Sport And Fitness",
      "Clothing And Accessories",
    ],
  },
  {
    img: "https://aarsunwoods.com/wp-content/uploads/2020/04/Royal-Gold-Chairs-with-National-Emblem-of-India.webp",
    links: [
      "Computers And Printers",
      "Furniture",
      "Goods For Children",
      "Home And Decor",
      "Office Products",
      "Sale",
      "Sport And Fitness",
    ],
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSij6NCYv2LgMvd8jcP1c0PGYpejCGk0fWNnHi5PrgePQ&s=10",
    links: [
      "Food And Gift Baskets",
      "Furniture",
      "Gift Cards And Tickets",
      "Goods For Children",
      "Health And Beauty",
      "Home And Decor",
      "Jewelry",
    ],
  },
  {
    img: "https://images.stockcake.com/public/c/8/3/c833154a-32f0-421c-85ef-f568518a666d_large/colorful-makeup-palette-stockcake.jpg",
    links: [
      "Jewelry",
      "Office Products",
      "Pet Supplies",
      "Sale",
      "Sport And Fitness",
      "Clothing And Accessories",
      "Computer And Printers",
    ],
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRj9x8DVk6cohfa0g3PqcshU3lrouu_oDrE1ngoO_l5eQ&s=10",
    links: [
      "Sport And Fitness",
      "Pet Supplies",
      "Jewelry",
      "Health And Beauty",
      "Gift Cards And Tickets",
      "Food And Gift Baskets",
      "Clothing And Accessories",
    ],
  },
];

export default function CategoriesGrid() {
  return (
    <div className="container py-4">
      <div className="row g-4">
        {blocks.map((block, i) => (
          <div className="col-12 col-md-6" key={i}>
            <div className="d-flex cat-block">
              <img src={block.img} alt="" className="cat-img" />
              <div className="cat-links ps-3">
                <ul className="list-unstyled mb-2">
                  {block.links.map((name) => (
                    <li key={name}>
                      <a href="#" className="cat-link">
                        {name}
                      </a>
                    </li>
                  ))}
                </ul>
                <a href="#" className="see-all">
                  See All
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-5">
        <button className="btn btn-info text-white px-4 py-2 cat-btn">
          SEE ALL CATEGORIES
        </button>
      </div>
    </div>
  );
}