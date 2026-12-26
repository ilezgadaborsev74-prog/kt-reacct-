import blue from '../../images/blue.jpg';
import ocean from '../../images/ocean.jpg';
import stark from '../../images/stark.jpg';
import vinna from '../../images/vinna.jpg';
import bobox from '../../images/bobox.jpg';
import shangri from '../../images/shangri.jpg';
import topview from '../../images/topview.jpg';
import green from '../../images/green.jpg';
import wodden from '../../images/wodden.jpg';
import boutiqe from '../../images/boutiqe.jpg';
import modern from '../../images/modern.jpg';
import silver from '../../images/silver.jpg';
import cashville from '../../images/cashville.jpg';

const picked = [
  [blue, 'Blue Origin Fams', 'Galle', 50],
  [ocean, 'Ocean Land', 'Trincomalee', 22],
  [stark, 'Stark House', 'Dehiwala', 856],
  [vinna, 'Vinna Vill', 'Beruwala', 62],
  [bobox, 'Bobox', 'Kandy', 72],
];

const hotels = [
  [shangri, 'Shangri-La', 'Colombo', true],
  [topview, 'Top View', 'Hikkaduwe'],
  [green, 'Green Villa', 'Kandy'],
  [wodden, 'Wodden Pit', 'Ambalangode'],
  [boutiqe, 'Boutiqe', 'Kandy'],
  [modern, 'Modern', 'Nuwereliya'],
  [silver, 'Silver Rain', 'Dehiwala'],
  [cashville, 'Cashville', 'Ampara', true],
];

export default function Gallery() {
  return (
    <>
      <section className="catalog">
        <h2>Most Picked</h2>
        <div className="picked">
          {picked.map(([img, name, city, price]) => (
            <div className="picked_card" key={name}>
              <img src={img} alt={name} />
              <span className="price"><b>${price}</b> per night</span>
              <div className="picked_text">
                <h3>{name}</h3>
                <p>{city}, Sri Lanka</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="catalog hotels">
        {hotels.map(([img, name, city, popular]) => (
          <article className="hotel" key={name}>
            <div className="hotel_img">
              <img src={img} alt={name} />
              {popular && <span className="price"><b>Popular</b> Choice</span>}
            </div>
            <h3>{name}</h3>
            <p>{city}, Sri Lanka</p>
          </article>
        ))}
      </section>
    </>
  );
}
