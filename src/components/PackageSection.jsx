import { useState } from 'react';
import { business, whatsappLink } from '../data/business.js';
import { getTikTokVideoId, packageVideos } from '../data/packageVideos.js';

const packages = [
  { key: '20k', label: '₦20,000' },
  { key: '30k', label: '₦30,000' },
  { key: '50k', label: '₦50,000' },
];

export default function PackageSection() {
  const [selectedPackage, setSelectedPackage] = useState('20k');
  const selected = packages.find((item) => item.key === selectedPackage);
  const videoId = getTikTokVideoId(packageVideos[selectedPackage]);

  return (
    <section className="packages" id="packages">
      <div className="package-inner">
        <div className="package-media">
          <div className="video-frame" key={selectedPackage}>
            {videoId ? (
              <iframe
                src={`https://www.tiktok.com/player/v1/${videoId}?music_info=1&description=1`}
                title={`${selected.label} grocery package TikTok video`}
                allow="encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="video-empty">
                <span className="play-mark" aria-hidden="true">▶</span>
                <strong>{selected.label} package</strong>
                <span>TikTok video link needed</span>
              </div>
            )}
          </div>
          <div className="image-label">PACKAGE<br />SPOTLIGHT</div>
        </div>
        <div className="package-copy">
          <div className="section-kicker light-kicker">A little bit of everything</div>
          <h2>Meet your new<br /><em>grocery routine.</em></h2>
          <p>Our grocery packages bring everyday favourites together in one easy order. Choose a budget that works for you, or tell us what you’d like in your own custom package.</p>
          <div className="price-chips" role="group" aria-label="Choose a grocery package">
            {packages.map((item) => (
              <button
                className={`price-chip${selectedPackage === item.key ? ' is-active' : ''}`}
                type="button"
                key={item.key}
                aria-pressed={selectedPackage === item.key}
                onClick={() => setSelectedPackage(item.key)}
              >{item.label}</button>
            ))}
          </div>
          <p className="fine-print">Package contents are confirmed when you order.</p>
          <a className="button button-cream custom-package" href={whatsappLink('Hi The Grocery Room, I’d like to customize a grocery package.')} target="_blank" rel="noreferrer">Custom package <span>↗</span></a>
        </div>
      </div>
    </section>
  );
}
