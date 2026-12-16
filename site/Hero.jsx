/* Hero.jsx — plain, printed-page hero: Eric's own words and licenses on the left, one real
   project photo with a caption on the right. Works with JavaScript off. */

/* Responsive project photo: AVIF at 800/1200/1600 px with the 1200 px JPEG as the
   <img src> (what Google indexes and what older browsers get). `p` is the photo's
   path without its size suffix, as scripts/project-photos.mjs writes them. */
function Pic({ p, w, h, alt, sizes, eager, className }) {
  const avif = [800, 1200, 1600].map(s => `${p}-${s}.avif ${s}w`).join(', ');
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={avif} sizes={sizes || '100vw'} />
      <img src={`${p}-1200.jpg`} width={w} height={h} alt={alt}
        loading={eager ? 'eager' : 'lazy'} decoding="async" fetchpriority={eager ? 'high' : undefined} />
    </picture>
  );
}
window.Pic = Pic;

const HERO_PHOTO = 'assets/projects/kitchen-remodel-before-and-after/18-the-kitchen-and-dining-area';

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div className="hero-inner">
          <div className="hero-lead">
            <p className="hero-kicker">Owner-operated &middot; Chelmsford, MA</p>
            <h1>Chelmsford remodeling, built by the same guy who gives you the estimate.</h1>
            <p className="hero-sub">
              I&rsquo;m Eric Murray. For over 30 years I&rsquo;ve built kitchens, baths, additions and
              custom carpentry in Chelmsford and the towns next door. You deal with me from the
              first visit to the final walk-through: no salesmen, no call center, no rotating crews.
              Licensed and insured in Massachusetts.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary btn-lg" href="#contact">
                Get a free estimate <i className="fa fa-arrow-right ico" aria-hidden="true"></i>
              </a>
              <a className="btn btn-ghost btn-lg" href="tel:19784799406">
                <i className="fa fa-phone ico" aria-hidden="true"></i> (978) 479-9406
              </a>
            </div>
            <div className="hero-sig">
              <img src="assets/eric-avatar.jpg" alt="" width="200" height="200" decoding="async" />
              <p>Call or text, and you&rsquo;ll get me, not an answering service.
                <a href="cost-estimator.html">Wondering what it costs? Try the estimator.</a></p>
            </div>
            <dl className="hero-facts">
              <div><dt>Google</dt><dd><a href={window.GOOGLE_REVIEWS_URL} target="_blank" rel="noopener">4.0 &#9733; (4 reviews)</a></dd></div>
              <div><dt>Mass. CSL</dt><dd>#077319</dd></div>
              <div><dt>HIC</dt><dd>#174394</dd></div>
              <div><dt>In business</dt><dd>Since 1989</dd></div>
            </dl>
          </div>

          <figure className="hero-media">
            <div className="hero-photo">
              <Pic p={HERO_PHOTO} w="1600" h="1200" eager sizes="(max-width: 960px) 100vw, 46vw"
                alt="A finished eat-in kitchen remodel by Murray Home Improvement: large island with seating, pendant lights, wood-look tile floor and a new bay window" />
            </div>
            <figcaption>
              Eat-in kitchen: new island, bay window and tile floor.{' '}
              <a href="projects/kitchen-remodel-before-and-after.html">See the whole job, before to after</a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
window.Hero = Hero;
window.HeroStatic = Hero;
