/* More.jsx — Meet Eric, brand band (truck), reviews, service-area map */

function About() {
  return (
    <section className="section about" id="about">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-media">
            <picture>
              <source type="image/avif" srcSet="assets/eric-on-site-800.avif 800w, assets/eric-on-site.avif 1200w" sizes="(max-width: 900px) 100vw, 46vw" />
              <img src="assets/eric-on-site.jpg" alt="Eric Murray, owner of Murray Home Improvement, on site in the middle of a kitchen remodel" loading="lazy" decoding="async" width="1200" height="1500" />
            </picture>
          </div>
          <div className="about-body">
            <span className="eyebrow">About me</span>
            <h2 className="section-title">Thirty-some years, one set of hands</h2>
            <p>Murray Home Improvement is just that: mine. When you hire us, you work with me,
              Eric Murray, from the first estimate to the final walk-through. I answer the phone,
              I&rsquo;m on the job, and I stand behind the work when it&rsquo;s done.</p>
            <p>Most of what I build is residential remodeling and additions: second stories,
              kitchens, bathrooms, basements, decks, exteriors and the odd custom piece, like the
              footbridge I built for the Town of Chelmsford. For kitchens and bigger jobs I plan
              the details with experienced designers, then build around your family&rsquo;s
              schedule. <b>I treat every house like someone lives in it, because someone does.</b></p>
            <div className="about-foot">
              <div className="signature">Eric Murray</div>
              <span className="sig-role">Owner &amp; general contractor</span>
            </div>
            <p className="reg-line">MA&nbsp;CSL&nbsp;#077319 · HIC&nbsp;#174394 · USDOT&nbsp;2353155</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function BrandBand() {
  const regs = ['USDOT 2353155', 'HIC #174394', 'MA CSL #077319'];
  return (
    <section className="brandband" aria-label="Murray Home Improvement">
      <img src="assets/murray-truck.jpg" alt="The Murray Home Improvement truck" loading="lazy" decoding="async" />
      <div className="brandband-veil"></div>
      <div className="wrap">
        <div className="brandband-inner">
          <span className="eyebrow">You&rsquo;ll see the truck</span>
          <h2 className="section-title">Frame to finish carpentry</h2>
          <p>On the road every day in Chelmsford and the towns next door. Licensed and insured.</p>
          <p className="reg-line">{regs.join(' \u00b7 ')}</p>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  // Real, attributed reviews only: the Google review (5 stars) and the two Facebook recommendations.
  const reviews = [
    { name: 'David Goodall', source: 'google', stars: 5,
      quote: 'Eric Murray did an amazing job on our home and roof repair after we sustained substantial damage from a tree falling on our home. Highly recommend Murray construction. A+ service' },
    { name: 'Larissa LaFauci Weeks', source: 'facebook', date: 'April 8, 2019',
      quote: 'Several people referred me to Murray Home Improvement and I couldn’t be more satisfied! It was a great experience and I would hire them for any home improvement needs! I really appreciate word of mouth recommendations and want others to know how great this company is!' },
    { name: 'Bryan Boyle', source: 'facebook', date: 'February 26, 2019',
      quote: 'Great customer service, quality work.' },
  ];
  const initials = (n) => n.split(' ').slice(0, 2).map(w => w[0]).join('');
  const Stars = ({ n }) => <span className="stars" role="img" aria-label={n + ' out of 5 stars'}>{[1, 2, 3, 4, 5].map(i => <i key={i} className={'fa ' + (i <= n ? 'fa-star' : 'fa-star-o')} aria-hidden="true"></i>)}</span>;
  return (
    <section className="section testimonials" id="reviews">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Reviews</span>
          <h2 className="section-title">Most of my work comes from neighbors talking</h2>
          <p className="section-lead">
            Word of mouth is how most jobs start. Here&rsquo;s what a few homeowners wrote.
          </p>
          <a className="g-rating" href={window.GOOGLE_REVIEWS_URL} target="_blank" rel="noopener">
            <span className="stars" aria-hidden="true"><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star"></i><i className="fa fa-star-o"></i></span>
            <span><b>4.0</b> on Google &middot; 4 reviews</span>
          </a>
        </div>
        <div className="reviews-grid">
          {reviews.map(r => (
            <figure className={'review' + (r.source === 'google' ? ' review-featured' : '')} key={r.name}>
              {r.source === 'google'
                ? <div className="review-badge review-badge-stars"><Stars n={r.stars} /> 5.0</div>
                : <div className="review-badge"><i className="fa fa-thumbs-up" aria-hidden="true"></i> Recommends</div>}
              <blockquote>{r.quote}</blockquote>
              <figcaption>
                <span className="review-avatar">{initials(r.name)}</span>
                <span className="review-meta">
                  <b>{r.name}</b>
                  {r.source === 'google'
                    ? <span><i className="fa fa-google" aria-hidden="true"></i> Google review</span>
                    : <span>{r.date} · <i className="fa fa-facebook-official" aria-hidden="true"></i> Facebook</span>}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div style={{ marginTop: '32px' }}>
          <a className="btn btn-ghost" href={window.GOOGLE_WRITE_REVIEW_URL} target="_blank" rel="noopener">
            <i className="fa fa-google ico" aria-hidden="true"></i> Worked with us? Leave a Google review
          </a>
        </div>
      </div>
    </section>
  );
}

function ServiceAreas() {
  // Chelmsford's bordering towns plus nearby Acton, Concord and Bedford — keep the area tight.
  const towns = [
    ['Lowell', 'towns/lowell.html'], ['Westford', 'towns/westford.html'], ['Tyngsborough', 'towns/tyngsborough.html'],
    ['Billerica', 'towns/billerica.html'], ['Carlisle', 'towns/carlisle.html'],
    ['Acton', 'towns/acton.html'], ['Concord', 'towns/concord.html'], ['Bedford', 'towns/bedford.html'],
  ];
  React.useEffect(() => {
    if (window.initServiceMap) window.initServiceMap();
  }, []);
  return (
    <section className="section" id="areas">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">Where I work</span>
          <h2 className="section-title">Chelmsford and the towns next door</h2>
          <p className="section-lead">
            I keep the work close to home, so I can be on every job: Chelmsford, the five towns that border it, and Acton, Concord and Bedford.
          </p>
        </div>
        <div className="map-wrap">
          <div id="service-map" data-base=""></div>
          <div className="map-badge">
            <img src="assets/logo-horizontal.png" alt="Murray Home Improvement" />
            <span className="map-badge-txt"><b>Service area</b><span>Chelmsford, MA</span></span>
          </div>
        </div>
        <p className="map-note"><i className="fa fa-info-circle ico" aria-hidden="true"></i> Tap a pin to read about the work I do in that town.</p>
        <div className="chip-links" style={{ marginTop: '28px' }}>
          {towns.map(t => <a key={t[1]} href={t[1]}>{t[0]}</a>)}
        </div>
        <div style={{ marginTop: '28px' }}>
          <a className="btn btn-ghost btn-lg" href="areas.html">View all service areas <i className="fa fa-arrow-right ico" aria-hidden="true"></i></a>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { About, Testimonials, BrandBand, ServiceAreas });
