# Kombine Website Audit

Scope: index, about, services, industries, case studies, contact, header and footer components, style.css, script.js, case_studies.js.
Note: this audit is based on reading the code and copy, not on a rendered visual review in a browser. Visual points are inferred from the CSS, image names and layout structure, and should be confirmed by eye.

## 1. The core problem: the site does not read as a marketing company

A visitor landing on the home page sees an architectural line drawing, a warm beige "paper" background, an orange accent, condensed uppercase headings, and illustrations of buildings. Every one of these signals architecture, interior design or a construction firm. The copy even reinforces it ("the same attention to detail as a well-designed space", "a well-designed space, a coffee prepared, a product crafted"). The word marketing barely appears above the fold.

Why this happens:
- The hero image (banner_image.png) is a building or studio drawing, not anything related to campaigns, content, ads, analytics or social media.
- The industries section uses "architectural illustrations" of a coffee shop, a real estate property, a SaaS office and an ecommerce store. These are shown as buildings, so the visitor sees four types of property rather than four types of client.
- The services section image is an "illustrated creative workspace" that looks like a room or a house plan.
- The headline "Crafting intelligent designs." says design, not marketing, and "designs" is the word people associate with interiors and architecture.
- The metaphor is used as the main idea of the brand instead of as a small supporting flourish.
- The page title is "Kombine Creative Studio", which also avoids the word marketing, while other pages say "Kombine Marketing". The brand name is inconsistent.

What a first-time visitor needs to understand within five seconds: who you are (a marketing agency), who you help (which kinds of businesses), and what result you deliver (leads, sales, followers, revenue). None of those three is stated clearly in the hero.

## 2. Design criticism

1. Visual metaphor is wrong for the business. See section 1. The drawings need to be replaced or reframed with marketing imagery: campaign creatives, social feeds on phones, ad dashboards, content mockups, real work samples.
2. No real people or real work in the hero. Agencies sell trust and taste. The hero should show actual output (posts, reels, brand kits, ads) rather than an illustration.
3. Palette feels like a home decor brand. Beige paper, warm tan and sand cards (#e3d6bf, #b9a587, #f2e8d8), dark charcoal and orange. These are earthy, interior design colours. Marketing and digital brands usually carry higher contrast, cleaner whites and a more energetic or confident palette.
4. The newest commit says "New white design", yet style.css still uses the beige paper variable and several beige panels. The site is a mix of old and new treatments, so it feels unfinished.
5. Typography is heavy on condensed uppercase (Oswald) with tight negative letter spacing. Large blocks of uppercase text are hard to read and give a poster or signage feel. Headlines like "WE COMBINE AI AND MARKETING EXPERTISE TO HELP BUSINESSES MARKET, DESIGN, AND SELL THEIR PRODUCTS TO THE RIGHT AUDIENCE" in all caps are too long to work as a heading.
6. Font loading is weak. Proxima Nova is a paid font declared through @font-face, and Oswald is referenced but the font stack has a syntax error in places (a missing comma after 'Proxima Nova' before Arial), so the fallback chain breaks on those rules.
7. Service cards on the home page are absolutely positioned with fixed pixel offsets (top: 380px, top: 530px, top: 600px, left: 33%, right: 18%) over a fixed min-height of 950px. This is fragile and will overlap or leave gaps at many screen widths. It is a collage layout that looks like a floor plan.
8. The home page repeats the same ideas many times: Selected Projects, Our Portfolio, About, Services, Industries, a form, and a final call to action. Several of these sections duplicate each other (two portfolio sections, a form followed immediately by another call to action that points back to the form).
9. Images are extremely heavy. kombine.png is about 5.4 MB, and at least eight other PNGs are between 2.6 and 3 MB. This will make the site slow, especially on mobile data in Pakistan, and hurts SEO and bounce rate.
10. The arrow icon is used on almost every button. It is consistent, but the sheer number of arrow buttons (every service card, every industry link, every CTA) makes every action look equally important and nothing stands out.
11. The metric cards (3.6M+ PKR generated, 45K+ engagement, 1000+ followers) are visually small proof compared with the large illustrations around them. Numbers are the strongest marketing credential the site has and they are buried.

## 3. Content deficiencies (what is missing or weak)

### Missing pages and sections
- No testimonials or client quotes anywhere.
- No client logo strip. Only four case studies exist and none are shown as logos.
- No team page or founder introduction. About page speaks as an abstract "we" with no names, faces or credentials. Agencies are bought on people.
- No process section (discovery, strategy, execution, reporting). Clients want to know how work happens and what they will get.
- No pricing guidance, packages or even a "starting from" range, and no explanation of how engagements are structured (retainer, project, monthly).
- No FAQ.
- No blog, insights or resources. This removes any chance of organic search traffic and weakens authority.
- No dedicated page for each service. All four services share one short card each with 2 lines of copy.
- No privacy policy or terms page. Footer links point to "#".
- No 404 page.

### Case studies are thin and unbalanced
- Only four case studies, and they are very uneven in strength. Second Cup F11 reports a rise from 70 to 80 customers per day, which is a 10 customer increase and does not look impressive without context (what was the revenue effect, what was the ad spend, what was the time period beyond "23 Jun to 23 Sep").
- Other studies show activity (1 reel a week, 3 static posts a week) rather than outcomes. Posting frequency is an input, not a result, and presenting it as a stat card undersells the work.
- The case study archive only has four cards, and the home page says "Selected Projects" and "Our Portfolio" for the same four items.
- No SaaS or ecommerce case study even though both are listed as industries served. The industries page claims expertise in four verticals but there is proof for only food, hospitality, technology and real estate. Ecommerce has no evidence at all.
- The case study data lives in a 27 KB JavaScript object and pages are rendered by script. This is not indexable by search engines the same way as static pages, and each case study has no unique URL or page title (it uses a query string like case_studies.html?project=iinix).

### Copy issues
- Heavy abstract language: "considered, purposeful, and made to be remembered", "thoughtful creative work", "meaningful impact", "forward-thinking businesses". This could describe any studio in any field and says nothing specific.
- Service descriptions describe an activity but not an outcome. "Building a recognizable presence through strategy, content and consistent brand communication" does not tell the client what they get or what improves.
- The about page spends its whole hero on philosophy. It does not say when Kombine started, who runs it, how many clients have been served, or what the team has done before.
- The About hero says "good marketing shouldn't feel manufactured" and then uses phrases that are very template-like, which undercuts the point.
- Services are inconsistent across pages. The home and services pages list four services (Social Media, Creative Content, Paid Advertising, AI & Automation). The About page lists six (Marketing & Growth, AI & Automation, Brand & Web Design, Content & Social Media, Lead Generation, Product Marketing). The contact form dropdown uses the six, the home form uses the four. A visitor cannot tell what Kombine actually sells.
- Industry name inconsistency: "Food Businesses" on the home page, "Food and Beverage" in case studies, "Hospitality" for Noori Gardens.
- The AI angle is mentioned repeatedly but never demonstrated. No example of an automation, no tool, no result. It reads as a buzzword.
- Brand name inconsistency: Kombine, Kombine Marketing, Kombine Creative Studio.
- Em dashes and stylistic punctuation appear in some copy (for example in the About card text), which gives a generated feel. Worth cleaning.

### Missing calls to action
- No clear primary action in the navigation. A "Start a project" or "Book a call" button should sit permanently in the header.
- Several buttons on the home page link to "#project_form" (underscore) while the actual id is "project-form" (hyphen), so the button "Start Your Project" in the industries section goes nowhere.
- "View all projects" on the home page links to "#project-form", the contact form, rather than to the case studies page.
- No WhatsApp link, phone number or booking link. For the Pakistani market, WhatsApp is usually the preferred first contact.

## 4. Technical deficiencies

1. Forms do not work. The contact form has action="#" and method="post" with no backend, and script.js has no submit handler for either form. Visitors who fill in the form will lose their message. This is the most serious issue on the site, because it breaks the only conversion path.
2. Header and footer are loaded with fetch() from components/. This fails when the site is opened as a local file, causes a flash of missing navigation, and the navigation will not exist for search engines or users with JavaScript disabled. Every page does include the placeholder div, so the nav works when served over http, but it depends entirely on JavaScript.
3. Navigation and footer links use absolute root paths such as "/services.html" and "/". These break if the site is deployed under a subfolder or tested locally, and are inconsistent with relative links like "case_studies.html" used elsewhere in the same menu.
4. Social links for YouTube and Behance are "#" in the footer and contact page. LinkedIn and Instagram on the contact page are also "#". Dead links look unprofessional.
5. Privacy Policy and Terms links are "#".
6. SEO basics are weak. The contact page title is just "Contact Us". The home page meta description talks about "selected branding, social media marketing and content projects" rather than describing the business. There are no Open Graph tags, no canonical URLs, no sitemap, no robots file, no structured data (Organization or LocalBusiness schema), and no Islamabad or Pakistan keywords in headings.
7. Accessibility. Contact details use symbols as icons (envelope and club glyphs) with no accessible labels, and the placeholder text is the only hint in some fields. The all caps text, low contrast beige on tan, and image-only links need review.
8. Contact form markup has formatting errors, for example `<input type="email"id="email"name="email"placeholder="you@company.com"required>` has no spaces between attributes. Browsers usually tolerate it, but it signals unchecked code.
9. Only 16 media queries across about 39 KB of CSS, while the home page uses many fixed pixel positions. Mobile layout needs to be tested carefully.
10. File naming is inconsistent (Baynoon.PNG, iinix.PNG, Second_Cup_F11.JPG with different case, spaces avoided but underscores and hyphens mixed). On a case sensitive server these can break.
11. Unused or duplicate assets in the assets folder (about.png, about.jpg, kombine_about.jpg, real_estate.png, real_estate_1.png, real_estate_2.png, real-estate.png, coffee.png, coffee_shop.png, several logo variations). This adds clutter and risk of using the wrong file.
12. Analytics is absent. There is no Google Analytics, Meta Pixel or any tracking, which is awkward for a marketing agency that sells measurable results.
13. The HTML has not been run through a validator. Leftover build comments remain in the markup, and the home page final call to action block should be checked for balanced tags.
14. services.html has uncommitted changes (git status shows it modified), so be sure it is reviewed before pushing.

## 5. Brand and positioning issues

- Positioning is vague. "Creative studio", "digital marketing studio", "marketing company" and "design studio" are all used. Pick one primary identity.
- No clear target client. The industries served page lists four very different sectors and ends with "Not seeing your industry?". An agency with four case studies is better off naming a sharp niche (for example, "marketing for restaurants and real estate in Pakistan") than appearing to do everything.
- No differentiator that a competitor could not claim. The AI and automation angle could be that differentiator, but it is not proven anywhere.
- No location focus. Based in Islamabad, but this appears only on the contact page. Local clients search for local agencies.
- No evidence of results beyond three small headline numbers. These numbers have no source, no time frame and no client attribution.

## 6. Recommended fixes in priority order

1. Make the forms actually work (Formspree, Netlify Forms, EmailJS or a small backend) and add a confirmation message. Add a WhatsApp button.
2. Rewrite the hero so it says what Kombine is and what it delivers. Example direction: "Marketing that brings you customers" with one line naming the services and one clear button. Replace the architectural drawing with real campaign and content mockups.
3. Reduce the house and architecture metaphor to a minor texture at most. Replace the building illustrations in the industries and services sections with industry-relevant marketing visuals, such as a phone showing a cafe's Instagram feed, a property ad creative, a SaaS landing page, a store ad.
4. Unify the service list into one set of four to six services and use it everywhere (home, services, about, both forms).
5. Rework the case studies to lead with outcomes (revenue, leads, followers, cost per result, time frame) and add before and after context. Give each case study its own static page and URL.
6. Add social proof: testimonials, client logos, a team or founder section, and the real names behind the work.
7. Add a process section and a simple engagement or pricing explanation.
8. Compress all images (target under 200 KB each, use WebP) and remove unused files.
9. Fix links: the broken "#project_form" anchor, the "View all projects" target, dead social links, absolute versus relative paths, and the missing legal pages.
10. Add SEO and analytics: unique titles, descriptions, Open Graph tags, sitemap, schema, Google Analytics and Meta Pixel.
11. Revisit the palette and typography to feel like a modern marketing brand: cleaner white, stronger contrast, sentence case headings, and fewer all caps blocks.
12. Test every page at phone widths, and convert the absolutely positioned service cards to a flexible grid.

## 7. Summary

The site is carefully styled and has a distinct personality, but that personality belongs to an architecture or interior design practice. The content is thin on proof, the offer is described inconsistently, the contact forms do not submit anywhere, and the images are far too heavy. The most valuable change is to reposition the visuals and the first screen so that a stranger instantly understands this is a marketing company, followed by making the forms work and adding real evidence of results.
