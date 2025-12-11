import "./home.css";
import Slider from "../../componate/slider/slider";
import SlideProduct from "../../componate/slideProduct/SlideProduct";
import PageAnimate from "../../componate/PageAnimate";

const category = [
  "laptops",
  "mobile-accessories",
  "smartphones",
  "sports-accessories",
  "sunglasses",
  "tablets",
  "womens-watches",
];
function Home() {
  return (
    <PageAnimate>
      <div className="home-page">
        <Slider />
        {category.map((item) => {
          return <SlideProduct key={item} title={item.replace("-", " ")}/>;
        })}
      </div>
    </PageAnimate>
  );
}

export default Home;
