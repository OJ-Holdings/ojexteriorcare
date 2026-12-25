import ServicePage from "@/components/ServicePage";

const HouseWashing = () => (
  <ServicePage
    path="/services/house-washing"
    review="Richard Green"
    towns="We wash houses from Kenosha up to Milwaukee, out to Waukesha, and down into northern Illinois. The jobs on this page are from Salem Lakes, Caledonia and Antioch."
    priceNote={
      <>
        <p>Size, buildup and access set your quote. Once we quote it, that’s the most you’ll pay.</p>
        <p>
          Doing the <a href="/services/window-cleaning">windows</a> or the <a href="/services/driveway-pressure-washing">driveway</a> too? Ask for both and we’ll price them together.
        </p>
      </>
    }
  />
);

export default HouseWashing;
