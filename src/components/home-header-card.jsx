import CardSlider from "./card-slider";

export default function HomeHeaderCards() {

    //first step is to fetch and preload home header cards array..

    //card not ready...add a preloading effects of loading home cards, please wait, count down to 18secs... a technique for render bounce back lols...
  return (
    <div className="p-5">
      <CardSlider
        duration={6.5}
        style="slide"
      />
    </div>
  );
}