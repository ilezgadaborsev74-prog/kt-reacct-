import Products from '../Products/Products';
import Gallery from './Gallery';
import room from '../../images/logo.png';

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <h1>Выбери смартфон, с которым удобно каждый день</h1>
          <p>Актуальные модели, честные цены и все характеристики в одном месте.</p>
          <a href="#catalog" className="btn">Смотреть товары</a>
        </div>
        <img className="hero_img" src={room} alt="Диван у окна" />
      </section>
      <Products />
      <Gallery />
    </main>
  );
}
