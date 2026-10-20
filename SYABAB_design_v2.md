# SYABAB Bali Tour & Travel — Design Specification

**Version:** 2.0  
**Reference:** User-provided Wonderly Travel landing-page screenshot

## 1. Design Vision

Create a modern, bright, image-led travel website for SYABAB Bali Tour & Travel. Follow the reference's visual structure: clean header, large destination hero, floating white service panel, compact benefit row, image cards, editorial promotional block, and a strong footer.

Adapt this structure to SYABAB's actual business: vehicle rental and Bali tourism activities. Do not copy the Wonderly name, logo, destination choices, or flight/hotel booking functionality.

The overall impression should be welcoming, professional, premium, and easy to scan. Use Bali photography as the main visual attraction and keep the interface simple.

## 2. Brand Identity and Colors

Use the supplied SYABAB logo as the official brand asset. Preserve its proportions and artwork. The logo uses dark navy and gold with Arabic lettering and Bali-inspired imagery.

The reference uses blue and white. Adapt that visual language to SYABAB:
- White and warm white for primary surfaces.
- Dark navy for text and brand-aligned details.
- Gold as a restrained accent.
- Ocean blue for primary buttons, links, and active states.
- WhatsApp green only for WhatsApp actions.

Suggested starting color tokens (validate against the actual logo):

| Token | Color | Usage |
|---|---|---|
| Primary blue | `#1262B8` | Primary buttons and links |
| Dark navy | `#10252B` | Headings, body text, dark accents |
| Brand gold | `#C49A43` | Small highlights and accents |
| Background | `#FFFFFF` | Main page background |
| Soft background | `#F4F8FC` | Alternate sections and panels |
| Muted text | `#64748B` | Supporting copy |
| Border | `#E2E8F0` | Card borders and dividers |
| WhatsApp green | `#25D366` | WhatsApp CTA only |

Avoid making the entire website blue. Use white space for balance and gold sparingly.

## 3. Typography

Use accessible modern fonts supporting Arabic and Latin:
- Arabic: **IBM Plex Sans Arabic** or **Noto Sans Arabic**
- Latin: **Inter** or **Manrope**

Use bold, clear sans-serif headings. The reference combines a strong headline with a contrasting italic phrase. For SYABAB, a restrained italic serif or elegant Arabic typographic treatment may be used for a short phrase, but never at the expense of readability.

Ensure Arabic shaping, line breaks, and punctuation render correctly.

## 4. Global Layout

- Main content max width: approximately `1200–1320px`.
- Desktop gutters: `36–48px`.
- Tablet gutters: `24–32px`.
- Mobile gutters: `16–20px`.
- Medium rounded corners: `12–18px`.
- Soft shadows for floating panels and cards where useful.
- Clear spacing, consistent alignment, and strong visual hierarchy.
- Avoid excessive glassmorphism, heavy gradients, parallax, and decorative animation.

## 5. Header and Navigation

Create a clean horizontal header similar in density to the reference.

Desktop:
- SYABAB logo.
- Navigation: Home, Car Rental, Activities, About Us, Contact Us.
- Arabic / English language switcher.
- WhatsApp contact action.
- Sticky behavior with a light background and subtle border or shadow.

Mobile:
- Compact logo.
- Accessible menu button.
- Keep language and WhatsApp access easy to find.
- Avoid crowding the header.

Arabic mode uses RTL layout. English mode uses LTR. Position navigation naturally for each language, but never mirror the logo artwork itself.

## 6. Hero Section

Use a wide, high-quality **Bali destination photograph**. Suitable imagery includes Bali coastline, Ubud greenery, rice terraces, tropical roads, Balinese scenery, or a vehicle in a genuine Bali setting.

Do not use Santorini, the Eiffel Tower, Dubai skyline, generic European mountains, or other unrelated destinations in the hero.

Suggested content:
- Headline: **Discover the Beauty of Bali**
- Supporting copy: “Explore Bali with comfortable transport and unforgettable local experiences.”
- Primary CTA: **Explore Services**
- Secondary CTA: **Chat on WhatsApp**

Place the text over a relatively calm part of the image. Use a subtle overlay only if necessary for contrast. The reference has a bright, airy look; avoid an overly dark cinematic treatment. Do not add a flight/hotel search form because SYABAB has no automated booking system.

## 7. Floating Service Shortcut Panel

The reference's white panel overlaps the bottom of the hero. Adapt it into a service navigation panel, not a booking form.

Shortcuts:
- Car Rental
- Rafting & Flying Fox
- ATV Adventure
- Water Sports

Use simple icons, concise labels, rounded corners, and a subtle shadow. Arrange horizontally on desktop and wrap or scroll accessibly on smaller screens. Clicking a shortcut navigates to the relevant page or section.

Do not include flight search, hotel search, dates, traveler selectors, departure cities, or fake availability.

## 8. Service Benefits Row

Below the shortcut panel, show up to four factual highlights with small icons and concise text. Use only statements confirmed by the business, for example:
- Vehicle options for different group sizes
- Driver and fuel included in listed vehicle prices
- Direct WhatsApp enquiries
- Car rental and Bali activities in one place

Do not claim “best price guarantee,” “24/7 support,” “secure booking,” awards, licenses, or large customer counts unless verified.

Use four columns on desktop, two on tablet, and a stacked or two-column layout on mobile.

## 9. Popular Services Cards

Use a heading such as **Explore Our Services** and an image-card layout inspired by the reference's destination cards.

Feature:
1. Car Rental
2. Rafting & Flying Fox
3. ATV Adventure
4. Water Sports

Each card should contain a relevant image, title, concise factual description, and CTA such as “Explore Service” or “Ask on WhatsApp.” Show a starting price only if it is clearly defined and approved. Do not invent “Bestseller,” “Popular,” or “Trending” badges.

## 10. Featured Vehicles

Use a card grid inspired by the reference's content cards. Each vehicle card should show:
- Vehicle photo
- Vehicle name
- Passenger capacity
- Price in SAR
- WhatsApp enquiry CTA

Use the approved vehicle list and prices from the project requirements. Keep the layout consistent and ensure it accommodates Arabic labels and RTL layout.

Display rental terms clearly:
- Typical rental duration: **8–10 hours**
- Vehicle price includes **fuel, driver, and vehicle**
- Overtime: **10% of the vehicle price per additional hour**

Do not display date pickers, booking calendars, availability status, checkout, or automated booking forms.

## 11. Tourism Activities

Create an Activities page or homepage section with:
- Rafting & Flying Fox
- ATV Adventure
- Water Sports

Use strong photography and clean cards. Show participant prices, package differences, duration, and inclusions only as provided and confirmed by the business.

Preserve source prices and participant conditions. The ATV Tandem source wording **“minimum 2–6 people”** is ambiguous and must be confirmed before being presented as a definitive rule. Do not silently reinterpret it. Do not make discounts the main selling point until their wording and terms are confirmed.

## 12. Editorial Promotional Block

Like the reference's large image-and-text block, create a Bali-focused promotional section.

Suggested heading: **Your Bali Adventure Awaits**

Suggested copy: “From comfortable rides to exciting outdoor activities, explore Bali at your own pace.”

CTA: **Explore Services** or **Chat on WhatsApp**

Use a real Bali photograph. Use customer photos only with permission. Keep the text concise and readable.

## 13. WhatsApp Interaction

WhatsApp is the primary enquiry channel.

When a visitor clicks a WhatsApp CTA on a vehicle or activity card:
- Open a chat with the business number.
- Prefill a short Arabic enquiry message.
- Include the selected service/package name and its SAR price.
- Let the visitor review and send the message; never send automatically.

Suggested Arabic message:
`السلام عليكم، أود الاستفسار عن [اسم الخدمة] بسعر [السعر] ريال سعودي. هل يمكن تزويدي بالتفاصيل؟`

Keep the phone number in one central configuration location. Format the supplied Indonesian number for WhatsApp using country code `62` without the leading local `0`. Verify the number before launch.

Provide a floating WhatsApp button that does not obscure important content or mobile controls.

## 14. Arabic and English Localization

Arabic is the default language; English is the alternative.

Arabic:
- Set document direction to `rtl`.
- Align text naturally for Arabic reading.
- Mirror directional UI elements where appropriate.
- Do not mirror logos, photos, or non-directional icons.
- Keep price labels and cards readable.

English:
- Set direction to `ltr`.
- Use left-to-right alignment.
- Keep the same design system and information hierarchy.

The language switcher must change the actual interface content and direction, not just its label.

## 15. Footer

Use a structured footer with a blue or navy surface, inspired by the reference's strong closing block.

Include SYABAB logo, main navigation, WhatsApp contact and phone number, and copyright text. Do not add a newsletter form unless the business will actually manage subscriptions. Do not invent social links or address information. Add Google Maps only after receiving a verified business location.

## 16. Responsive Design

Desktop:
- Full navigation.
- Wide hero with clear text hierarchy.
- Floating service shortcut panel.
- Four-column benefit row where space allows.
- Service cards and vehicle cards in multi-column grids.

Tablet:
- Reduce gutters and heading sizes.
- Reflow benefit and service grids.
- Keep shortcut labels readable.

Mobile:
- Compact header and accessible menu.
- Hero crop suitable for narrow screens; avoid placing text over busy areas.
- Stack hero text and CTAs as needed.
- Use one or two card columns depending on width.
- Keep price and passenger capacity easy to scan.
- Prevent horizontal overflow in both RTL and LTR.
- Keep floating WhatsApp clear of important controls.

## 17. Motion, Accessibility, and SEO

- Use subtle hover/focus states and gentle entrance transitions only where useful.
- Respect reduced-motion preferences.
- Ensure keyboard navigation and visible focus.
- Maintain sufficient contrast and semantic heading order.
- Add descriptive alt text to meaningful images.
- Add localized titles and descriptions for Arabic and English.
- Optimize image sizes and loading.
- Avoid unsupported claims and keyword stuffing.

## 18. Scope

This is a marketing and enquiry website, not a booking platform.

Included: Home, Car Rental, Activities, About Us, Contact Us, Arabic and English, responsive layout, WhatsApp links with prefilled messages, and basic SEO.

Not included unless separately approved: online payment, checkout, automated reservations, customer accounts, admin dashboard, backend/database, live vehicle availability, flight/hotel booking, or newsletter subscription management.

## 19. Asset and Content Checklist

- [ ] Approved high-resolution SYABAB logo
- [ ] Confirmed and active WhatsApp number
- [ ] Bali photography with usage rights
- [ ] Customer photos and publication permission, if used
- [ ] Final Arabic and English copy
- [ ] Verified address or map link, if displayed
- [ ] Confirmed discount terms
- [ ] Clarified ATV Tandem participant rules
- [ ] Final review of all vehicle and activity prices
- [ ] Confirm all photos represent Bali and the offered services

## 20. Final Direction

Follow the reference's bright travel landing-page structure: clean header, large Bali hero, overlapping white service panel, benefit icons, image cards, editorial promotional block, and strong footer.

Adapt it to SYABAB through the navy-and-gold logo, use ocean blue for selected UI accents, and make WhatsApp the primary enquiry path. Use Bali imagery throughout. The reference is inspiration for layout only; SYABAB's actual services, approved images, prices, and confirmed terms remain the source of truth.
