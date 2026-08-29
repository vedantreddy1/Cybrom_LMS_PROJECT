# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: site-smoke.spec.js >> scan /admin/firstPage/alumni/components/csvfilecreator
- Location: tests\smoke\site-smoke.spec.js:174:3

# Error details

```
Error: /admin/firstPage/alumni/components/csvfilecreator produced 70 browser/runtime errors

expect(received).toHaveLength(expected)

Expected length: 0
Received length: 70
Received array:  [{"message": "Loading the script 'https://connect.facebook.net/en_US/fbevents.js' violates the following Content Security Policy directive: \"script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.magicui.design\". Note that 'script-src-elem' was not explicitly set, so 'script-src' is used as a fallback. The action has been blocked.", "type": "console"}, {"message": "Failed to load resource: the server responded with a status of 404 (Not Found)", "type": "console"}, {"message": "Broken image: https://res.cloudinary.com/dbnwywv61/image/upload/v1785334705/recognize/szzdtes1cmij9jrktqnx.png?w=256&q=75", "type": "image"}, {"message": "Broken image: https://res.cloudinary.com/dbnwywv61/image/upload/v1785334714/recognize/sqditecatjewx1ckhp9l.jpg?w=3840&q=75", "type": "image"}, {"message": "Broken image: https://res.cloudinary.com/dbnwywv61/image/upload/v1785334706/recognize/s23niw5scv7lpfupp3ul.jpg?w=96&q=75", "type": "image"}, {"message": "Broken image: https://res.cloudinary.com/dbnwywv61/image/upload/v1785334707/recognize/w0lwdctyywlavmibpxfw.png?w=96&q=75", "type": "image"}, {"message": "Broken image: https://res.cloudinary.com/dbnwywv61/image/upload/v1785334708/recognize/revnklgz3qv4xefb83jq.png?w=96&q=75", "type": "image"}, {"message": "Broken image: https://res.cloudinary.com/dbnwywv61/image/upload/v1785334708/recognize/wifjwzlqnxpyrylf1jjp.png?w=96&q=75", "type": "image"}, {"message": "Broken image: https://res.cloudinary.com/dbnwywv61/image/upload/v1785334710/recognize/ylgr1bxnxvltx2yyi7vq.jpg?w=384&q=75", "type": "image"}, {"message": "Broken image: https://res.cloudinary.com/dbnwywv61/image/upload/v1785334711/recognize/yyqp9hq6ynyazhce4j5l.png?w=384&q=75", "type": "image"}, …]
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
          - generic [ref=e461]:
            - img "gallery" [ref=e463]
            - img "gallery" [ref=e465]
            - img "gallery" [ref=e467]
            - img "gallery" [ref=e469]
            - img "gallery" [ref=e471]
            - img "gallery" [ref=e473]
            - img "gallery" [ref=e475]
            - img "gallery" [ref=e477]
          - generic [ref=e479]:
            - paragraph [ref=e480]: MEMORIES
            - paragraph [ref=e481]: Moments that matter
        - generic [ref=e486]:
          - img "Cybrom Internship" [ref=e488]
          - generic [ref=e490]:
            - paragraph [ref=e491]:
              - generic [ref=e492]: "0"
              - text: +
            - paragraph [ref=e493]: Placements Across
            - paragraph [ref=e495]:
              - generic [ref=e496]: "0"
              - text: +
            - paragraph [ref=e497]: Companies Worldwide
    - generic [ref=e513]:
      - generic [ref=e514]: Campus Tour
      - heading "Our Infrastructure" [level=2] [ref=e515]
      - paragraph [ref=e517]: Explore the modern classrooms, innovation labs and learning spaces where future IT professionals build their careers.
      - paragraph [ref=e518]: A glimpse of our modern facilities and campus environment
    - generic [ref=e717]:
      - generic: ✦
      - generic: ✦
      - generic: ✦
      - generic: ✦
      - generic: ✦
      - generic [ref=e723]:
        - generic [ref=e724]: 📰 FEATURED IN
        - heading "Making Headlines" [level=2] [ref=e725]:
          - text: Making
          - generic [ref=e726]: Headlines
        - paragraph [ref=e727]: Recognized by India's leading newspapers and media for transforming thousands of careers.
      - generic [ref=e728]:
        - generic [ref=e730]:
          - generic [ref=e732]:
            - img "news" [ref=e735]
            - generic: Featured
          - generic [ref=e738]:
            - img "news" [ref=e741]
            - generic: Featured
          - generic [ref=e744]:
            - img "news" [ref=e747]
            - generic: Featured
          - generic [ref=e750]:
            - img "news" [ref=e753]
            - generic: Featured
          - generic [ref=e756]:
            - img "news" [ref=e759]
            - generic: Featured
        - button [ref=e761] [cursor=pointer]
        - button [ref=e762] [cursor=pointer]
  - contentinfo [ref=e763]:
    - generic [ref=e765]:
      - generic [ref=e766]:
        - paragraph [ref=e767]: Start Your Journey
        - heading "Ready to Build Your Tech Career?" [level=2] [ref=e768]
        - paragraph [ref=e769]: Learn from industry experts, build real-world projects and receive dedicated placement assistance.
        - generic [ref=e770]:
          - link "Explore Courses" [ref=e771] [cursor=pointer]:
            - /url: "#"
          - link "Contact Us" [ref=e772] [cursor=pointer]:
            - /url: /contacts
      - generic [ref=e773]:
        - generic [ref=e774]:
          - generic [ref=e775]:
            - img "Cybrom Technology Pvt. Ltd." [ref=e776]
            - generic [ref=e777]: 🚀 Trusted by 15,000+ Students
            - paragraph [ref=e778]: Empowering students with industry-oriented training, live projects, expert mentorship, certifications, and placement assistance.
            - generic [ref=e780]:
              - link [ref=e781] [cursor=pointer]:
                - /url: https://www.facebook.com/cybromtechnologybhopal/
              - link [ref=e782] [cursor=pointer]:
                - /url: https://www.instagram.com/cybromacademy/
              - link [ref=e783] [cursor=pointer]:
                - /url: https://x.com/cybrom_tech
              - link [ref=e784] [cursor=pointer]:
                - /url: https://www.linkedin.com/company/cybrom-technology/posts/?feedView=all
            - generic [ref=e785]:
              - paragraph [ref=e786]: 📞 9755996968
              - paragraph [ref=e787]: ✉ info@cybrom.com
              - paragraph [ref=e788]: 📍 118, Sector A, Nizamuddin Colony, Indrapuri, Bhopal, MP – 462021
            - generic [ref=e789]: ⭐⭐⭐⭐⭐ Rated by Thousands of Students
          - generic [ref=e790]:
            - generic [ref=e791]:
              - paragraph [ref=e792]: WHY CHOOSE CYBROM
              - heading "Build Your Future With Confidence." [level=2] [ref=e793]
              - paragraph [ref=e794]: We help students become industry-ready through practical learning, real-world projects, expert mentorship and placement support.
            - generic [ref=e795]:
              - generic [ref=e796]:
                - generic [ref=e797]: 🚀
                - generic [ref=e798]: Live Project Training
              - generic [ref=e799]:
                - generic [ref=e800]: 🎯
                - generic [ref=e801]: Placement Assistance
              - generic [ref=e802]:
                - generic [ref=e803]: 👨‍🏫
                - generic [ref=e804]: Industry Mentors
              - generic [ref=e805]:
                - generic [ref=e806]: 📜
                - generic [ref=e807]: Globally Recognized Certifications
              - generic [ref=e808]:
                - generic [ref=e809]: 💼
                - generic [ref=e810]: Resume Building
              - generic [ref=e811]:
                - generic [ref=e812]: 🎤
                - generic [ref=e813]: Mock Interviews
            - generic [ref=e814]:
              - generic [ref=e815]:
                - generic [ref=e816]: 120+
                - generic [ref=e817]: Courses
              - generic [ref=e818]:
                - generic [ref=e819]: 15K+
                - generic [ref=e820]: Students
              - generic [ref=e821]:
                - generic [ref=e822]: 95%
                - generic [ref=e823]: Placement Support
              - generic [ref=e824]:
                - generic [ref=e825]: 50+
                - generic [ref=e826]: Expert Mentors
        - generic [ref=e828]:
          - generic [ref=e831]:
            - generic [ref=e832]:
              - generic [ref=e833]:
                - generic [ref=e834]: 🖥️
                - heading "Fullstack Web" [level=3] [ref=e835]
                - paragraph [ref=e836]: 3 Learning Tracks
              - generic [ref=e837]: →
            - list [ref=e838]:
              - listitem [ref=e839]:
                - generic [ref=e840]: ●
                - link "Python" [ref=e841] [cursor=pointer]:
                  - /url: /fullstack-web/python
              - listitem [ref=e842]:
                - generic [ref=e843]: ●
                - link "Java" [ref=e844] [cursor=pointer]:
                  - /url: /fullstack-web/java
              - listitem [ref=e845]:
                - generic [ref=e846]: ●
                - link "MERNSTACK" [ref=e847] [cursor=pointer]:
                  - /url: /fullstack-web/mernstack
          - generic [ref=e850]:
            - generic [ref=e851]:
              - generic [ref=e852]:
                - generic [ref=e853]: 🛡️
                - heading "Cyber Security" [level=3] [ref=e854]
                - paragraph [ref=e855]: 2 Learning Tracks
              - generic [ref=e856]: →
            - list [ref=e857]:
              - listitem [ref=e858]:
                - generic [ref=e859]: ●
                - link "Cyber Security & Ethical Hacking" [ref=e860] [cursor=pointer]:
                  - /url: /cyber-security/cyber-security-ethical-hacking
              - listitem [ref=e861]:
                - generic [ref=e862]: ●
                - link "DevOps & Cloud" [ref=e863] [cursor=pointer]:
                  - /url: /cyber-security/devops-cloud
          - generic [ref=e866]:
            - generic [ref=e867]:
              - generic [ref=e868]:
                - generic [ref=e869]: 📊
                - heading "Data Programs" [level=3] [ref=e870]
                - paragraph [ref=e871]: 2 Learning Tracks
              - generic [ref=e872]: →
            - list [ref=e873]:
              - listitem [ref=e874]:
                - generic [ref=e875]: ●
                - link "Data Analytics" [ref=e876] [cursor=pointer]:
                  - /url: /data-programs/data-analytics
              - listitem [ref=e877]:
                - generic [ref=e878]: ●
                - link "Data Science" [ref=e879] [cursor=pointer]:
                  - /url: /data-programs/data-science
          - generic [ref=e882]:
            - generic [ref=e883]:
              - generic [ref=e884]:
                - generic [ref=e885]: 🤖
                - heading "AI-ML" [level=3] [ref=e886]
                - paragraph [ref=e887]: 2 Learning Tracks
              - generic [ref=e888]: →
            - list [ref=e889]:
              - listitem [ref=e890]:
                - generic [ref=e891]: ●
                - link "Artificial Intelligence with Gen AI" [ref=e892] [cursor=pointer]:
                  - /url: /ai-ml/artificial-intelligence-with-gen-ai
              - listitem [ref=e893]:
                - generic [ref=e894]: ●
                - link "Machine Learning" [ref=e895] [cursor=pointer]:
                  - /url: /ai-ml/machine-learning
          - generic [ref=e898]:
            - generic [ref=e899]:
              - generic [ref=e900]:
                - generic [ref=e901]: 📈
                - heading "Digital Marketing" [level=3] [ref=e902]
                - paragraph [ref=e903]: 1 Learning Tracks
              - generic [ref=e904]: →
            - list [ref=e905]:
              - listitem [ref=e906]:
                - generic [ref=e907]: ●
                - link "Digital Marketing" [ref=e908] [cursor=pointer]:
                  - /url: /digital-marketing/digital-marketing
          - generic [ref=e911]:
            - generic [ref=e912]:
              - generic [ref=e913]:
                - generic [ref=e914]: ✨
                - heading "More" [level=3] [ref=e915]
                - paragraph [ref=e916]: 2 Learning Tracks
              - generic [ref=e917]: →
            - list [ref=e918]:
              - listitem [ref=e919]:
                - generic [ref=e920]: ●
                - link "Integrated-programs" [ref=e921] [cursor=pointer]:
                  - /url: /more/integrated-programs
              - listitem [ref=e922]:
                - generic [ref=e923]: ●
                - link "blogs" [ref=e924] [cursor=pointer]:
                  - /url: /more/blogs
        - generic [ref=e925]:
          - link "-" [ref=e927] [cursor=pointer]:
            - /url: "-"
          - paragraph [ref=e928]: © 2026 Cybrom Technology Pvt. Ltd.. All Rights Reserved.
  - link "Chat on WhatsApp" [ref=e929] [cursor=pointer]:
    - /url: https://wa.me/9755996968?text=Hi%20Cybrom%2C%20I%20am%20interested%20in%20learning%20more%20about%20your%20courses.
    - generic [ref=e930]:
      - generic [ref=e931]: Need Admission Help?
      - generic [ref=e932]: Chat with our counselor on WhatsApp
  - region "Notifications alt+T"
  - alert [ref=e939]: Cybrom Technology Pvt. Ltd.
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
      |       ^ Error: /admin/firstPage/alumni/components/csvfilecreator produced 70 browser/runtime errors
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