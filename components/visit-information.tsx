import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react'

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Tapriwala+415+Sowripalayam+Road+Peelamedu+Coimbatore'
const address =
  '415, Sowripalayam Road, Peelamedu, Thirumagal Nagar, Masakalipalayam, Puthur, Coimbatore, Tamil Nadu 641004'

export function VisitInformation({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'visit-information visit-information-compact' : 'visit-information'}>
      <div className="visit-panel">
        <article className="visit-card address-card">
          <MapPin aria-hidden="true" />
          <p className="card-label">Our location</p>
          <address>{address}</address>
          <a className="button button-primary visit-directions-btn" href={mapsUrl} target="_blank" rel="noreferrer">
            Get directions <ArrowUpRight aria-hidden="true" />
          </a>
          {!compact && (
            <iframe
              className="map-preview"
              title="Map showing Tapriwala in Peelamedu, Coimbatore"
              src="https://maps.google.com/maps?q=Tapriwala%20415%20Sowripalayam%20Road%20Peelamedu%20Coimbatore&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </article>
        <article className="visit-card">
          <Clock3 aria-hidden="true" />
          <p className="card-label">Opening hours</p>
          <div className="hours-row">
            <span>Tuesday – Sunday</span>
            <span>12 PM – 10 PM</span>
          </div>
          <div className="hours-row">
            <span>Monday</span>
            <span className="closed-label">Closed</span>
          </div>
          <p className="card-note">Drop by for a cup and stay awhile.</p>
        </article>
        <article className="visit-card contact-card">
          <Phone aria-hidden="true" />
          <p className="card-label">Contact &amp; reservations</p>
          <a className="phone-number" href="tel:+918098511777">
            080985 11777
          </a>
          <p className="card-note">Reserve a table or explore us on:</p>
          <div className="booking-links">
            <a href="https://www.zomato.com/coimbatore/tapriwala-peelamedu/book" target="_blank" rel="noreferrer">
              Zomato <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="https://www.district.in/dining/coimbatore/tapriwala-peelamedu/book" target="_blank" rel="noreferrer">
              District <ArrowUpRight aria-hidden="true" />
            </a>
            <a
              href="https://www.swiggy.com/restaurants/tapriwala-the-contemporary-tea-cafe-peelamedu-coimbatore-986528/dineout"
              target="_blank"
              rel="noreferrer"
            >
              Swiggy <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
      {!compact && <p className="visit-business-name">Tapriwala – The Contemporary Tea Cafe</p>}
    </div>
  )
}
