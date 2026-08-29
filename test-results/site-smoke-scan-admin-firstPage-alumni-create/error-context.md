# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site-smoke.spec.js >> scan /admin/firstPage/alumni/create
- Location: tests\smoke\site-smoke.spec.js:174:3

# Error details

```
Error: /admin/firstPage/alumni/create produced 1 browser/runtime errors

expect(received).toHaveLength(expected)

Expected length: 0
Received length: 1
Received array:  [{"message": "Loading the script 'https://connect.facebook.net/en_US/fbevents.js' violates the following Content Security Policy directive: \"script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.magicui.design\". Note that 'script-src-elem' was not explicitly set, so 'script-src' is used as a fallback. The action has been blocked.", "type": "console"}]
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e4]:
      - link "WhatsApp 9755996968" [ref=e5] [cursor=pointer]:
        - /url: https://wa.me/9755996968
        - generic [ref=e8]: "9755996968"
      - paragraph [ref=e9]: Upskill Now With Cybrom technology
      - generic [ref=e10]:
        - link "Facebook" [ref=e11] [cursor=pointer]:
          - /url: https://facebook.com/cybromtechnologybhopal
        - link "LinkedIn" [ref=e14] [cursor=pointer]:
          - /url: https://linkedin.com/company/cybrom-technology
      - button
    - navigation [ref=e17]:
      - link "Cybrom home" [ref=e19] [cursor=pointer]:
        - /url: /
        - img "Cybrom" [ref=e20]
      - list [ref=e22]:
        - listitem [ref=e23]:
          - button "Fullstack Web" [ref=e24]
        - listitem [ref=e28]:
          - button "Cyber Security" [ref=e29]
        - listitem [ref=e33]:
          - button "Data Programs" [ref=e34]
        - listitem [ref=e38]:
          - button "AI-ML" [ref=e39]
        - listitem [ref=e43]:
          - button "Digital Marketing" [ref=e44]
        - listitem [ref=e48]:
          - button "More" [ref=e49]
      - link [ref=e53] [cursor=pointer]:
        - /url: /contacts
        - button "Contact Us" [ref=e54]
  - generic [ref=e57]:
    - generic [ref=e60]:
      - generic [ref=e62]:
        - heading "Central India’s No.1" [level=1] [ref=e63]
        - generic [ref=e64]: Job-Oriented Training Institute
      - button "Contact Us" [ref=e71] [cursor=pointer]
    - heading "Talent Trained at Cybrom, Trusted by Industry Giants Updated" [level=2] [ref=e74]
    - generic [ref=e78]:
      - generic [ref=e79]:
        - generic [ref=e80]: Student Success Stories
        - heading "Every student, a success story to inspire you!" [level=2] [ref=e83]
        - paragraph [ref=e84]: Explore the career journeys of students who transformed their skills into real opportunities.
      - generic [ref=e85]:
        - generic [ref=e86]:
          - article [ref=e87]:
            - generic [ref=e92]: "01"
            - generic [ref=e94]: Success Story
            - generic:
              - heading "SEO Operator" [level=3]
              - paragraph: SEO Operator
            - generic:
              - generic:
                - generic:
                  - paragraph: Career Journey
          - article [ref=e96]:
            - generic [ref=e101]: "02"
            - generic [ref=e103]: Success Story
            - generic:
              - heading "AI + IoT Engineer" [level=3]
              - paragraph: AI + IoT Engineer
            - generic:
              - generic:
                - generic:
                  - paragraph: Career Journey
          - article [ref=e105]:
            - generic [ref=e110]: "03"
            - generic [ref=e112]: Success Story
            - generic:
              - heading "IOT Developer" [level=3]
              - paragraph: IOT Developer
            - generic:
              - generic:
                - generic:
                  - paragraph: Career Journey
          - article [ref=e114]:
            - generic [ref=e119]: "04"
            - generic [ref=e121]: Success Story
            - generic:
              - heading "RAG Engineer" [level=3]
              - paragraph: RAG Engineer
            - generic:
              - generic:
                - generic:
                  - paragraph: Career Journey
          - article [ref=e123]:
            - generic [ref=e128]: "05"
            - generic [ref=e130]: Success Story
            - generic:
              - heading "LLM-powered Developer" [level=3]
              - paragraph: LLM-powered Developer
            - generic:
              - generic:
                - generic:
                  - paragraph: Career Journey
          - article [ref=e132]:
            - generic [ref=e137]: "06"
            - generic [ref=e139]: Success Story
            - generic:
              - heading "Computer Vision Developer" [level=3]
              - paragraph: Computer Vision Developer
            - generic:
              - generic:
                - generic:
                  - paragraph: Career Journey
          - article [ref=e141]:
            - generic [ref=e146]: "07"
            - generic [ref=e148]: Success Story
            - generic:
              - heading "Data/ML Developer" [level=3]
              - paragraph: Data/ML Developer
            - generic:
              - generic:
                - generic:
                  - paragraph: Career Journey
        - generic [ref=e150]: Hover over a story to explore
    - generic [ref=e152]:
      - banner [ref=e153]:
        - generic [ref=e154]:
          - generic [ref=e155]:
            - figure [ref=e156]:
              - img "Preview" [ref=e158]
            - heading "Recognized for Excellence in Technology Training" [level=2] [ref=e159]
            - generic [ref=e160]: Cybrom Technology has earned recognition for delivering industry-oriented IT training, professional certifications, and career-focused learning experiences. Thousands of students have successfully launched their careers through our practical training methodology, expert mentorship, and placement assistance.
            - button "Apply Now" [ref=e162] [cursor=pointer]
          - complementary [ref=e163]:
            - img "Certificate Preview" [ref=e166]
      - generic [ref=e169]:
        - article [ref=e170]:
          - generic [ref=e172]:
            - img "25,000+" [ref=e173]
            - heading "25,000+" [level=2] [ref=e174]
            - paragraph [ref=e175]: Students Successfully Trained
        - article [ref=e176]:
          - generic [ref=e178]:
            - img "500+" [ref=e179]
            - heading "500+" [level=2] [ref=e180]
            - paragraph [ref=e181]: Hiring Partners
        - article [ref=e182]:
          - generic [ref=e184]:
            - img "95%" [ref=e185]
            - heading "95%" [level=2] [ref=e186]
            - paragraph [ref=e187]: Placement Assistance
        - article [ref=e188]:
          - generic [ref=e190]:
            - img "120+" [ref=e191]
            - heading "120+" [level=2] [ref=e192]
            - paragraph [ref=e193]: Expert Trainers
    - generic [ref=e194]:
      - heading "Trusted by 25,000+ Students Across India" [level=2] [ref=e195]
      - generic [ref=e196]:
        - figure [ref=e197]:
          - img "Partner logo 1" [ref=e198]
        - figure [ref=e199]:
          - img "Partner logo 2" [ref=e200]
        - figure [ref=e201]:
          - img "Partner logo 3" [ref=e202]
    - generic [ref=e204]:
      - generic [ref=e206]:
        - text: Mentor-Led
        - generic [ref=e207]: Courses
      - button "Certifications program" [ref=e210]
      - generic [ref=e212]:
        - generic [ref=e213] [cursor=pointer]: All
        - generic [ref=e216] [cursor=pointer]: Fullstack Web
        - generic [ref=e219] [cursor=pointer]: Cyber Security
        - generic [ref=e222] [cursor=pointer]: Data Programs
        - generic [ref=e225] [cursor=pointer]: AI-ML
        - generic [ref=e228] [cursor=pointer]: Digital Marketing
      - generic [ref=e231]:
        - generic [ref=e233]:
          - generic [ref=e237] [cursor=pointer]:
            - img "Program Image" [ref=e239]
            - paragraph [ref=e241]: Click for more info →
          - generic [ref=e245] [cursor=pointer]:
            - img "Program Image" [ref=e247]
            - paragraph [ref=e249]: Click for more info →
          - generic [ref=e253] [cursor=pointer]:
            - img "Program Image" [ref=e255]
            - paragraph [ref=e257]: Click for more info →
          - generic [ref=e261] [cursor=pointer]:
            - img "Program Image" [ref=e263]
            - paragraph [ref=e265]: Click for more info →
          - generic [ref=e269] [cursor=pointer]:
            - img "Program Image" [ref=e271]
            - paragraph [ref=e273]: Click for more info →
          - generic [ref=e277] [cursor=pointer]:
            - img "Program Image" [ref=e279]
            - paragraph [ref=e281]: Click for more info →
          - generic [ref=e285] [cursor=pointer]:
            - img "Program Image" [ref=e287]
            - paragraph [ref=e289]: Click for more info →
          - generic [ref=e293] [cursor=pointer]:
            - img "Program Image" [ref=e295]
            - paragraph [ref=e297]: Click for more info →
          - generic [ref=e301] [cursor=pointer]:
            - img "Program Image" [ref=e303]
            - paragraph [ref=e305]: Click for more info →
          - generic [ref=e309] [cursor=pointer]:
            - img "Program Image" [ref=e311]
            - paragraph [ref=e313]: Click for more info →
          - paragraph [ref=e321] [cursor=pointer]: Click for more info →
          - paragraph [ref=e329] [cursor=pointer]: Click for more info →
        - generic [ref=e330]:
          - button [ref=e331]
          - button [ref=e334]
    - generic [ref=e342]:
      - generic [ref=e343]:
        - text: WHY CHOOSE CYBROM
        - heading "Learn. Build. Get Hired." [level=2] [ref=e344]
        - paragraph [ref=e345]: Learn from experienced mentors, build real-world projects and gain career-focused skills that prepare you for today's technology industry.
      - generic [ref=e346]:
        - generic [ref=e347]:
          - generic [ref=e348]:
            - img "icon" [ref=e353]
            - heading "Industry Experts" [level=3] [ref=e354]
            - paragraph [ref=e355]: Learn directly from experienced professionals working on real-world technologies.
          - generic [ref=e356]:
            - img "icon" [ref=e361]
            - heading "Live Projects" [level=3] [ref=e362]
            - paragraph [ref=e363]: Learn directly from experienced professionals working on real-world technologies.
        - generic [ref=e365]:
          - generic [ref=e366]: 🎥 Campus Tour
          - button [ref=e367]
          - button [ref=e372]
          - generic [ref=e377]:
            - generic [ref=e378]:
              - heading "Your Career Starts Here" [level=2] [ref=e379]
              - heading "Empowering future professionals through industry-focused training, expert mentorship, live projects, and dedicated placement support to help students build successful careers in technology." [level=2] [ref=e380]
            - generic [ref=e381]: "14"
        - generic [ref=e382]:
          - generic [ref=e383]:
            - img "icon" [ref=e388]
            - heading "Placement Support" [level=3] [ref=e389]
            - paragraph [ref=e390]: Resume preparation, mock interviews, and complete placement assistance until you're hired.
          - generic [ref=e391]:
            - img "icon" [ref=e396]
            - heading "Modern Infrastructure" [level=3] [ref=e397]
            - paragraph [ref=e398]: Modern classrooms, updated curriculum, and an environment designed for hands-on learning.
    - generic [ref=e400]:
      - generic [ref=e401]:
        - generic [ref=e402]:
          - img "Cybrom Success" [ref=e403]
          - generic [ref=e404]: JOB-READY • REAL PLACEMENTS • BRIGHT FUTURE
        - generic [ref=e409]:
          - generic [ref=e410]:
            - paragraph [ref=e411]: Smart Learning
            - heading "AI-Powered" [level=2] [ref=e412]
            - paragraph [ref=e413]: Intelligent LMS for personalised education
          - img "AI Powered Learning" [ref=e415]
      - generic [ref=e416]:
        - generic [ref=e417]:
          - generic [ref=e422]:
            - generic [ref=e423]:
              - paragraph [ref=e424]: 5 Year
              - paragraph [ref=e425]: Placement
              - paragraph [ref=e426]: Assistance
            - img "Placement Assistance" [ref=e427]
          - generic [ref=e432]:
            - generic [ref=e433]:
              - paragraph [ref=e434]: Experienced
              - generic [ref=e437]:
                - generic [ref=e438]: M
                - generic [ref=e439]: e
                - generic [ref=e440]: "n"
                - generic [ref=e441]: t
                - generic [ref=e442]: o
                - generic [ref=e443]: r
                - generic [ref=e444]: s
            - img "Experienced Mentors" [ref=e445]
        - generic [ref=e450]:
          - generic [ref=e452]:
            - generic [ref=e453]: LIFE AT CYBROM
            - heading "More Than Just Learning" [level=2] [ref=e455]:
              - text: More Than Just
              - generic [ref=e456]: Learning
          - generic [ref=e460]:
            - paragraph [ref=e461]: MEMORIES
            - paragraph [ref=e462]: Moments that matter
        - generic [ref=e467]:
          - img "Cybrom Internship" [ref=e469]
          - generic [ref=e471]:
            - paragraph [ref=e472]:
              - generic [ref=e473]: "0"
              - text: +
            - paragraph [ref=e474]: Placements Across
            - paragraph [ref=e476]:
              - generic [ref=e477]: "0"
              - text: +
            - paragraph [ref=e478]: Companies Worldwide
    - generic [ref=e494]:
      - generic [ref=e495]: Campus Tour
      - heading "Our Infrastructure" [level=2] [ref=e496]
      - paragraph [ref=e498]: Explore the modern classrooms, innovation labs and learning spaces where future IT professionals build their careers.
      - paragraph [ref=e499]: A glimpse of our modern facilities and campus environment
    - generic [ref=e698]:
      - generic: ✦
      - generic: ✦
      - generic: ✦
      - generic: ✦
      - generic: ✦
      - generic [ref=e704]:
        - generic [ref=e705]: 📰 FEATURED IN
        - heading "Making Headlines" [level=2] [ref=e706]:
          - text: Making
          - generic [ref=e707]: Headlines
        - paragraph [ref=e708]: Recognized by India's leading newspapers and media for transforming thousands of careers.
      - generic [ref=e709]:
        - generic [ref=e711]:
          - generic [ref=e713]:
            - img "news" [ref=e716]
            - generic: Featured
          - generic [ref=e719]:
            - img "news" [ref=e722]
            - generic: Featured
          - generic [ref=e725]:
            - img "news" [ref=e728]
            - generic: Featured
          - generic [ref=e731]:
            - img "news" [ref=e734]
            - generic: Featured
          - generic [ref=e737]:
            - img "news" [ref=e740]
            - generic: Featured
        - button [ref=e742] [cursor=pointer]
        - button [ref=e743] [cursor=pointer]
  - contentinfo [ref=e744]:
    - generic [ref=e746]:
      - generic [ref=e747]:
        - paragraph [ref=e748]: Start Your Journey
        - heading "Ready to Build Your Tech Career?" [level=2] [ref=e749]
        - paragraph [ref=e750]: Learn from industry experts, build real-world projects and receive dedicated placement assistance.
        - generic [ref=e751]:
          - link "Explore Courses" [ref=e752] [cursor=pointer]:
            - /url: "#"
          - link "Contact Us" [ref=e753] [cursor=pointer]:
            - /url: /contacts
      - generic [ref=e754]:
        - generic [ref=e755]:
          - generic [ref=e756]:
            - img "Cybrom Technology Pvt. Ltd." [ref=e757]
            - generic [ref=e758]: 🚀 Trusted by 15,000+ Students
            - paragraph [ref=e759]: Empowering students with industry-oriented training, live projects, expert mentorship, certifications, and placement assistance.
            - generic [ref=e761]:
              - link [ref=e762] [cursor=pointer]:
                - /url: https://www.facebook.com/cybromtechnologybhopal/
              - link [ref=e763] [cursor=pointer]:
                - /url: https://www.instagram.com/cybromacademy/
              - link [ref=e764] [cursor=pointer]:
                - /url: https://x.com/cybrom_tech
              - link [ref=e765] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/cybrom-technology/posts/?feedView=all
            - generic [ref=e766]:
              - paragraph [ref=e767]: 📞 9755996968
              - paragraph [ref=e768]: ✉ info@cybrom.com
              - paragraph [ref=e769]: 📍 118, Sector A, Nizamuddin Colony, Indrapuri, Bhopal, MP – 462021
            - generic [ref=e770]: ⭐⭐⭐⭐⭐ Rated by Thousands of Students
          - generic [ref=e771]:
            - generic [ref=e772]:
              - paragraph [ref=e773]: WHY CHOOSE CYBROM
              - heading "Build Your Future With Confidence." [level=2] [ref=e774]
              - paragraph [ref=e775]: We help students become industry-ready through practical learning, real-world projects, expert mentorship and placement support.
            - generic [ref=e776]:
              - generic [ref=e777]:
                - generic [ref=e778]: 🚀
                - generic [ref=e779]: Live Project Training
              - generic [ref=e780]:
                - generic [ref=e781]: 🎯
                - generic [ref=e782]: Placement Assistance
              - generic [ref=e783]:
                - generic [ref=e784]: 👨‍🏫
                - generic [ref=e785]: Industry Mentors
              - generic [ref=e786]:
                - generic [ref=e787]: 📜
                - generic [ref=e788]: Globally Recognized Certifications
              - generic [ref=e789]:
                - generic [ref=e790]: 💼
                - generic [ref=e791]: Resume Building
              - generic [ref=e792]:
                - generic [ref=e793]: 🎤
                - generic [ref=e794]: Mock Interviews
            - generic [ref=e795]:
              - generic [ref=e796]:
                - generic [ref=e797]: 120+
                - generic [ref=e798]: Courses
              - generic [ref=e799]:
                - generic [ref=e800]: 15K+
                - generic [ref=e801]: Students
              - generic [ref=e802]:
                - generic [ref=e803]: 95%
                - generic [ref=e804]: Placement Support
              - generic [ref=e805]:
                - generic [ref=e806]: 50+
                - generic [ref=e807]: Expert Mentors
        - generic [ref=e809]:
          - generic [ref=e812]:
            - generic [ref=e813]:
              - generic [ref=e814]:
                - generic [ref=e815]: 🖥️
                - heading "Fullstack Web" [level=3] [ref=e816]
                - paragraph [ref=e817]: 3 Learning Tracks
              - generic [ref=e818]: →
            - list [ref=e819]:
              - listitem [ref=e820]:
                - generic [ref=e821]: ●
                - link "Python" [ref=e822] [cursor=pointer]:
                  - /url: /fullstack-web/python
              - listitem [ref=e823]:
                - generic [ref=e824]: ●
                - link "Java" [ref=e825] [cursor=pointer]:
                  - /url: /fullstack-web/java
              - listitem [ref=e826]:
                - generic [ref=e827]: ●
                - link "MERNSTACK" [ref=e828] [cursor=pointer]:
                  - /url: /fullstack-web/mernstack
          - generic [ref=e831]:
            - generic [ref=e832]:
              - generic [ref=e833]:
                - generic [ref=e834]: 🛡️
                - heading "Cyber Security" [level=3] [ref=e835]
                - paragraph [ref=e836]: 2 Learning Tracks
              - generic [ref=e837]: →
            - list [ref=e838]:
              - listitem [ref=e839]:
                - generic [ref=e840]: ●
                - link "Cyber Security & Ethical Hacking" [ref=e841] [cursor=pointer]:
                  - /url: /cyber-security/cyber-security-ethical-hacking
              - listitem [ref=e842]:
                - generic [ref=e843]: ●
                - link "DevOps & Cloud" [ref=e844] [cursor=pointer]:
                  - /url: /cyber-security/devops-cloud
          - generic [ref=e847]:
            - generic [ref=e848]:
              - generic [ref=e849]:
                - generic [ref=e850]: 📊
                - heading "Data Programs" [level=3] [ref=e851]
                - paragraph [ref=e852]: 2 Learning Tracks
              - generic [ref=e853]: →
            - list [ref=e854]:
              - listitem [ref=e855]:
                - generic [ref=e856]: ●
                - link "Data Analytics" [ref=e857] [cursor=pointer]:
                  - /url: /data-programs/data-analytics
              - listitem [ref=e858]:
                - generic [ref=e859]: ●
                - link "Data Science" [ref=e860] [cursor=pointer]:
                  - /url: /data-programs/data-science
          - generic [ref=e863]:
            - generic [ref=e864]:
              - generic [ref=e865]:
                - generic [ref=e866]: 🤖
                - heading "AI-ML" [level=3] [ref=e867]
                - paragraph [ref=e868]: 2 Learning Tracks
              - generic [ref=e869]: →
            - list [ref=e870]:
              - listitem [ref=e871]:
                - generic [ref=e872]: ●
                - link "Artificial Intelligence with Gen AI" [ref=e873] [cursor=pointer]:
                  - /url: /ai-ml/artificial-intelligence-with-gen-ai
              - listitem [ref=e874]:
                - generic [ref=e875]: ●
                - link "Machine Learning" [ref=e876] [cursor=pointer]:
                  - /url: /ai-ml/machine-learning
          - generic [ref=e879]:
            - generic [ref=e880]:
              - generic [ref=e881]:
                - generic [ref=e882]: 📈
                - heading "Digital Marketing" [level=3] [ref=e883]
                - paragraph [ref=e884]: 1 Learning Tracks
              - generic [ref=e885]: →
            - list [ref=e886]:
              - listitem [ref=e887]:
                - generic [ref=e888]: ●
                - link "Digital Marketing" [ref=e889] [cursor=pointer]:
                  - /url: /digital-marketing/digital-marketing
          - generic [ref=e892]:
            - generic [ref=e893]:
              - generic [ref=e894]:
                - generic [ref=e895]: ✨
                - heading "More" [level=3] [ref=e896]
                - paragraph [ref=e897]: 2 Learning Tracks
              - generic [ref=e898]: →
            - list [ref=e899]:
              - listitem [ref=e900]:
                - generic [ref=e901]: ●
                - link "Integrated-programs" [ref=e902] [cursor=pointer]:
                  - /url: /more/integrated-programs
              - listitem [ref=e903]:
                - generic [ref=e904]: ●
                - link "blogs" [ref=e905] [cursor=pointer]:
                  - /url: /more/blogs
        - generic [ref=e906]:
          - link "-" [ref=e908] [cursor=pointer]:
            - /url: "-"
          - paragraph [ref=e909]: © 2026 Cybrom Technology Pvt. Ltd.. All Rights Reserved.
  - link "Chat on WhatsApp" [ref=e910] [cursor=pointer]:
    - /url: https://wa.me/9755996968?text=Hi%20Cybrom%2C%20I%20am%20interested%20in%20learning%20more%20about%20your%20courses.
    - generic [ref=e911]:
      - generic [ref=e912]: Need Admission Help?
      - generic [ref=e913]: Chat with our counselor on WhatsApp
  - region "Notifications alt+T"
  - alert [ref=e920]: Cybrom Technology Pvt. Ltd.
```

# Test source

```ts
  209 | 
  210 |     /*
  211 |      * Failed network requests
  212 |      */
  213 | 
  214 |     page.on("requestfailed", (request) => {
  215 |       const url = request.url();
  216 | 
  217 |       if (shouldIgnoreRequest(url)) {
  218 |         return;
  219 |       }
  220 | 
  221 |       failedRequests.push({
  222 |         url,
  223 |         error: request.failure()?.errorText || "Unknown request failure",
  224 |       });
  225 |     });
  226 | 
  227 |     console.log(`\n🔍 Checking: ${route}`);
  228 | 
  229 |     /*
  230 |      * Navigate
  231 |      */
  232 | 
  233 |     const response = await page.goto(route, {
  234 |       waitUntil: "domcontentloaded",
  235 |       timeout: 30_000,
  236 |     });
  237 | 
  238 |     /*
  239 |      * Navigation response
  240 |      */
  241 | 
  242 |     expect(response, `No response received for ${route}`).not.toBeNull();
  243 | 
  244 |     const status = response.status();
  245 | 
  246 |     console.log(`   HTTP ${status}`);
  247 | 
  248 |     expect(status, `${route} returned HTTP ${status}`).toBeLessThan(400);
  249 | 
  250 |     /*
  251 |      * Give Next.js / React time to finish hydration
  252 |      */
  253 | 
  254 |     await page.waitForTimeout(1000);
  255 | 
  256 |     /*
  257 |      * Check broken images
  258 |      */
  259 | 
  260 |     const brokenImages = await page.locator("img").evaluateAll((images) =>
  261 |       images
  262 |         .filter((img) => !img.complete || img.naturalWidth === 0)
  263 |         .map((img) => ({
  264 |           src: img.currentSrc || img.src,
  265 |           alt: img.alt,
  266 |         })),
  267 |     );
  268 | 
  269 |     for (const image of brokenImages) {
  270 |       errors.push({
  271 |         type: "image",
  272 |         message: `Broken image: ${image.src}`,
  273 |       });
  274 |     }
  275 | 
  276 |     /*
  277 |      * Report runtime / console / image errors
  278 |      */
  279 | 
  280 |     if (errors.length > 0) {
  281 |       console.log("\n   ❌ ERRORS:");
  282 | 
  283 |       for (const error of errors) {
  284 |         console.log(`      [${error.type}] ${error.message}`);
  285 |       }
  286 |     }
  287 | 
  288 |     /*
  289 |      * Report failed requests
  290 |      */
  291 | 
  292 |     if (failedRequests.length > 0) {
  293 |       console.log("\n   ❌ FAILED REQUESTS:");
  294 | 
  295 |       for (const request of failedRequests) {
  296 |         console.log(`      ${request.url}`);
  297 | 
  298 |         console.log(`      → ${request.error}`);
  299 |       }
  300 |     }
  301 | 
  302 |     /*
  303 |      * Fail the test if problems exist
  304 |      */
  305 | 
  306 |     expect(
  307 |       errors,
  308 |       `${route} produced ${errors.length} browser/runtime errors`,
> 309 |     ).toHaveLength(0);
      |       ^ Error: /admin/firstPage/alumni/create produced 1 browser/runtime errors
  310 | 
  311 |     expect(
  312 |       failedRequests,
  313 |       `${route} produced ${failedRequests.length} failed requests`,
  314 |     ).toHaveLength(0);
  315 | 
  316 |     console.log(`   ✅ ${route}`);
  317 |   });
  318 | }
  319 | 
```