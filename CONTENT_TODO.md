# CONTENT_TODO.md

Items pending live-site verification from `https://inamigosfoundation.org.in` (blocked until Chrome remote debugging is enabled on `chrome://inspect/#remote-debugging` so the browser agent can read the live pages and post-animation counter values):

- [ ] **Navigation structure:** Verify exact top-level nav labels, dropdowns, and link hrefs from `/`.
- [ ] **Hero slides:** Copy exact headline, subheading, and CTA text for every hero slide on `/`.
- [ ] **Six causes (`/causes/*`):** Copy exact category, name, and full description from `/causes`, `/causes/sewa`, `/causes/bachpanshala`, `/causes/jeev`, `/causes/udaan`, `/causes/prakriti`, and `/causes/vikas`.
- [ ] **Programme count inconsistency:** Reconcile `"7 programmes"` vs six causes once `/causes` and `/about` are inspected.
- [ ] **Counters:** Scroll to the impact counters section, wait for count-up animation to complete, and record exact final values + labels.
- [ ] **Story, About & Milestones:** Copy exact text from `/about`, `/our-story`, and `/milestones`.
- [ ] **Events, Blog & Gallery:** Copy exact items from `/events`, `/blog` (plus every individual blog post), and `/gallery` (with tags).
- [ ] **Volunteer, Internships, Contact & Donate:** Copy exact text, phone, physical address, and any email inconsistencies (standardized to `support@inamigosfoundation.org.in` in `lib/content.ts`).
- [ ] **Footer link columns & social URLs:** Verify exact column headings, links, and social media URLs from the live site footer.
