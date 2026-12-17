import Script from 'next/script';

// Bee Pro Hub reviews widget (FBS sub-account). Shown on every page, above the footer.
// review-widget.js resizes the iframe to the height of its content.
export function ReviewsWidget() {
  return (
    <section aria-labelledby="reviews-widget-title" className="bg-white py-16 lg:py-20">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-gold">Customer Reviews</span>
          <h2 id="reviews-widget-title" className="section-title mt-4 text-charcoal">
            What Our Clients Say
          </h2>
        </div>
        <div className="mt-10">
          <iframe
            className="lc_reviews_widget"
            src="https://reputationhub.site/reputation/widgets/review_widget/mM4wSXzPfzwwFKBKgb3g"
            title="FBS Construction customer reviews"
            frameBorder={0}
            scrolling="no"
            loading="lazy"
            style={{ minWidth: '100%', width: '100%' }}
          />
        </div>
      </div>
      <Script
        id="bph-review-widget"
        src="https://reputationhub.site/reputation/assets/review-widget.js"
        strategy="lazyOnload"
      />
    </section>
  );
}
