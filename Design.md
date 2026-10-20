# SYABAB Bali Tour & Travel --- Design Specification

**Version:** 1.0\
**Date:** 18 October 2026

## 1. Project Overview

Create a premium, image-led website for **SYABAB Bali Tour & Travel**, a
Bali-based vehicle rental and tourism activities service. The primary
audience is Arabic-speaking visitors from Saudi Arabia and the wider
Middle East.

Use the first reference image as the layout and visual-direction
reference, but replace its mountain-road photography with authentic,
high-quality **Bali destination photography**. Use the supplied SYABAB
logo as the brand identity reference. Take inspiration from the
reference's editorial composition, generous whitespace, large
photographic hero, floating panels, service highlights, and vehicle
cards. Do not copy the DriveGo name, logo, wording, or exact brand
assets.

The result should feel polished, welcoming, premium, and easy to use.

## 2. Design Goals

-   Communicate Bali travel, comfort, and reliable transportation at
    first glance.
-   Make vehicle rental options easy to scan and compare.
-   Present tourism activities as attractive visual experiences.
-   Make WhatsApp the primary conversion path.
-   Support Arabic-first visitors with an English language option.
-   Work well on desktop, tablet, and mobile.
-   Keep animation minimal and purposeful.

## 3. Brand Direction

### Brand character

-   Contemporary Arabian elegance
-   Premium, warm, confident, and welcoming
-   Bali-inspired rather than generic car-rental branding
-   Clear and practical, without excessive decoration

### Logo

Use the supplied SYABAB logo as the primary brand asset. It combines
dark navy lettering and illustration with gold accents, Arabic
lettering, a vehicle, and Bali-inspired scenery.

-   Prefer the full logo on white, warm-white, or light backgrounds.
-   Keep the logo proportions intact; do not stretch, redraw, or apply
    effects.
-   Leave clear space around the logo.
-   Avoid placing the full logo over a busy photograph unless a contrast
    panel is provided.

## 4. Color Palette

Use the logo as the source of truth. These suggested values should be
checked against the supplied logo before implementation.

  -----------------------------------------------------------------------
  Role                    Suggested color         Usage
  ----------------------- ----------------------- -----------------------
  Primary dark            `#10252B`               Main text, navigation,
                                                  dark buttons, icons

  Brand gold              `#C49A43`               Small highlights,
                                                  active states, dividers

  Warm white              `#FAF9F5`               Main page background

  White                   `#FFFFFF`               Cards, navigation,
                                                  content panels

  Secondary text          `#687276`               Descriptions and
                                                  metadata

  Light border            `#E7E6E0`               Dividers and card
                                                  borders

  WhatsApp green          `#25D366`               WhatsApp actions only
  -----------------------------------------------------------------------

Use gold as an accent rather than a large background fill. Keep contrast
strong. Let Bali photography provide natural greens, ocean blues, and
sunset tones.

## 5. Typography

Use a modern sans-serif typeface that supports Arabic and Latin scripts.
Suggested options: - Arabic: **IBM Plex Sans Arabic** or **Noto Sans
Arabic** - Latin: **Inter** or **Manrope**

Use large, confident hero headings, readable body text, and clear
hierarchy for vehicle names, passenger capacity, and SAR prices. Ensure
Arabic shaping and punctuation render correctly.

## 6. Layout and Visual Language

Follow the reference image's overall composition: - Clean top navigation
on a light surface. - Large, wide hero image with a subtle overlay if
needed for readability. - Clear headline and two primary actions in the
hero. - Compact service-benefit row below the hero. - Editorial
introduction pairing text with a large image and smaller image tiles. -
Featured vehicle section with image-led cards. - Activities section and
WhatsApp call to action. - Structured footer.

Use generous whitespace, consistent alignment, restrained corner radii,
subtle borders, and soft shadows only when useful. Avoid excessive
glassmorphism, heavy gradients, and decorative animation.

Suggested starting tokens: - Content max width: `1200–1320px` - Desktop
gutters: `40–64px` - Tablet gutters: `24–32px` - Mobile gutters:
`16–20px` - Card radius: `12–18px`

## 7. Homepage Structure

### Header / Navigation

Include the SYABAB logo, Home, Car Rental, Activities, About Us, Contact
Us, an Arabic/English language switcher, and a WhatsApp contact action.
Keep the header sticky. On mobile, collapse navigation into an
accessible menu.

### Hero

Use a high-quality, wide **Bali destination photograph**, not the
mountain-road image from the reference. Suitable directions include Bali
coastal roads, Ubud greenery, rice terraces, coastline, or scenic ocean
views. A premium vehicle may appear if the image genuinely fits the Bali
setting.

Do not use generic Alpine mountains or scenery that could be mistaken
for another destination.

Hero content: - Headline equivalent to **"Discover the beauty of
Bali"** - One short supporting sentence about exploring Bali
comfortably - Primary CTA: **Explore Services** - Secondary CTA: **Chat
on WhatsApp**

Use a subtle overlay only if necessary for readable text. Do not add a
booking/search form because the site has no automated booking system.

### Trust / Brand Introduction

Show a concise brand introduction and a collage or row of authentic
customer photos supplied and approved by the business.

-   Use only genuine customer photos with permission to publish.
-   Do not fabricate customer photos, ratings, testimonials, client
    counts, awards, or claims.
-   If customer photos are not available, use destination imagery
    temporarily and mark customer assets as pending.

### Service Highlights

Feature four categories as image cards: 1. Car Rental 2. Rafting &
Flying Fox 3. ATV Adventure 4. Water Sports

Each card needs a relevant image, short title, concise description, and
clear CTA.

### Featured Vehicles

Use a catalogue-style card grid inspired by the reference's "Choose Your
Ride" section. Each card should prioritize vehicle photo, vehicle name,
passenger capacity, SAR price, and WhatsApp enquiry CTA. Use approved
project data and do not invent specifications or availability.

### Closing CTA and Footer

End with a clear invitation to explore Bali and contact the business via
WhatsApp. Include logo, navigation, WhatsApp contact, phone number, and
copyright. Do not invent address, social links, opening hours,
certifications, or customer statistics. If a map is included, use a
verified location or a clearly marked placeholder.

## 8. Car Rental Page

Use a catalogue layout, not a booking-engine interface.

-   Group vehicles visually by category where helpful.
-   Show a strong photo, name, passenger capacity, and SAR price on each
    card.
-   State that the typical rental duration is **8--10 hours**.
-   State that the vehicle price includes **fuel, driver, and vehicle**.
-   Explain overtime as **10% of the vehicle price per additional
    hour**.
-   Keep terms visible but secondary to the vehicle name and price.
-   Add a WhatsApp CTA to every vehicle card.

Do not show date pickers, pickup/drop-off forms, live availability,
checkout, or automated booking flows unless the scope is formally
expanded.

## 9. Tourism Activities Page

Create one Activities page with category anchors: - Rafting & Flying
Fox - ATV Adventure - Water Sports

Use image-led cards. Show participant price tiers and package
differences directly on each card. Preserve the source prices,
durations, inclusions, and participant conditions exactly as supplied by
the business.

The ATV Tandem wording **"minimum 2--6 people"** is unclear. Do not
silently rewrite it as a confirmed minimum/maximum rule. Mark it for
client confirmation before publication. Do not publish unconfirmed
package details as settled facts.

## 10. WhatsApp Interaction

WhatsApp is the primary contact method.

When a visitor clicks a WhatsApp CTA on a vehicle or activity card: -
Open a chat with the business number. - Prefill a short Arabic enquiry
message. - Include the selected service/package name and SAR price. -
Let the visitor review and send the message themselves; never send
automatically.

Suggested Arabic template:

`السلام عليكم، أود الاستفسار عن [اسم الخدمة] بسعر [السعر] ريال سعودي. هل يمكن تزويدي بالتفاصيل؟`

Keep the business phone number configurable in one central place. Format
the supplied Indonesian number for WhatsApp using country code `62` and
remove the leading local `0`. Verify the number with the business before
launch.

Also provide a floating WhatsApp button that does not cover important
content or mobile controls.

## 11. Arabic and English Localization

Arabic is the default language; English is the alternative.

### Arabic

-   Set document direction to `rtl`.
-   Align Arabic text appropriately.
-   Mirror directional elements when needed.
-   Do not mirror logos, photos, or non-directional icons.
-   Ensure cards, prices, labels, and CTAs remain readable and logically
    ordered.

### English

-   Set direction to `ltr`.
-   Restore left-to-right alignment and directional elements.
-   Keep the same design system and content hierarchy.

The language switcher must change the actual interface language and
direction, not just its label.

## 12. Responsive Behavior

**Desktop:** full navigation, wide hero, editorial image/text sections,
multi-column grids.

**Tablet:** reduce gutters and spacing, reflow editorial sections,
reduce grid columns.

**Mobile:** compact header, short hero crop, stacked content, one-column
cards when needed, readable prices and capacity, no horizontal overflow,
and a floating WhatsApp button that does not obscure content.

Use mobile-first implementation and test Arabic RTL separately from
English LTR.

## 13. Motion and Interaction

Use subtle hover/focus states, gentle section entrance transitions where
appropriate, smooth scrolling for category anchors, visible keyboard
focus, and respect for reduced-motion preferences. Avoid autoplay
carousels, excessive parallax, and animations that interfere with
reading.

## 14. Accessibility and SEO

-   Use semantic page structure and meaningful heading order.
-   Add descriptive alt text to meaningful images.
-   Support keyboard navigation and visible focus states.
-   Maintain sufficient text contrast.
-   Use clear accessible names for buttons and links.
-   Add localized page titles and descriptions for Arabic and English.
-   Include suitable metadata and social-sharing metadata.
-   Optimize image sizes and loading.
-   Avoid keyword stuffing and unsupported claims.

## 15. Scope Boundaries

This is a marketing and enquiry website, not a booking platform.

**Included** - Home - Car Rental - Activities - About Us - Contact Us -
Arabic and English interface - Responsive layout - WhatsApp deep links
with prefilled messages - Basic SEO - Google Maps location only after a
verified location is provided

**Not included unless separately approved** - Online payments or
checkout - Automated reservations or booking system - Customer accounts
or authentication - Admin dashboard - Backend/database - Live vehicle
availability - Booking calendar or pickup/drop-off search form -
Unverified testimonials, ratings, statistics, or certifications

## 16. Content and Asset Checklist

-   [ ] Approved high-resolution SYABAB logo files
-   [ ] Confirmed, active WhatsApp number
-   [ ] Authentic Bali destination photography with usage rights
-   [ ] Customer photos and permission to publish
-   [ ] Final Arabic and English copy
-   [ ] Verified business address or Google Maps link, if displayed
-   [ ] Confirmation of discount wording and terms
-   [ ] Clarification of ATV Tandem participant rules
-   [ ] Final review of all vehicle and activity prices
-   [ ] Confirmation that images accurately represent the offered
    services

## 17. Final Design Direction

The finished website should feel like a premium travel brand, combining
the visual clarity of the supplied car-rental reference with SYABAB's
own identity. Lead with beautiful Bali photography, use dark navy and
gold as restrained brand accents, make vehicles and activities easy to
compare, and guide visitors toward WhatsApp.

The reference is a guide for layout and visual rhythm, not a source of
business facts. SYABAB's actual services, approved images, verified
pricing, and confirmed terms remain the source of truth.
