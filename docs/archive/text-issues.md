# Text issues found in the portfolio

Recorded at commit 8a4468e. Nothing here has been changed in the site; each item is for the owner to decide.

## Empty or missing content
- data/projects.ts: `caption` and `description` are empty for all eight projects (the cards omit them).
- data/projects.ts: `url` is `#` for six projects. No component reads this field.
- components/sections/Experience.tsx: no bullets for "Student Ambassador" or the SEDS "Club President" entry.
- components/sections/Conferences.tsx: `short` is empty for "Spacevision 2025".
- components/Navbar.tsx: the brand name slot at the left of the navigation bar is empty.
- components/Carousel.tsx: every image has `alt=""`.

## Typos and punctuation
- projects.ts, Hexapod `how`: "comine" (combine).
- projects.ts, Smart Car `how`: "on a aluminum chassis".
- projects.ts, Hexapod `why`: "six legged".
- projects.ts, Drone `why`: "trade rigidity for weight which is why me and my team wanted".
- About.tsx: "expand upon my projects software" (project's / projects' software).
- About.tsx: "for the 2027 year".
- Conferences.tsx, Esri description: no final period.
- Experience.tsx, NASA LSPACE: double space in "team to  deliver".

## Dates that have passed (as of 2026-12-24)
- Rocket `results`: "awaiting its November launch date".
- Drone `results`: "expected to be complete in Fall 2026" (status is still "In Progress").

## Differences between the site and the resumes
- GPA: the site shows 3.8 / 4.0; both resumes show 3.78.
- The downloadable resume (public/about_me/) has no NASA LSPACE, Extern or Volunteer Center entry; the site has all three.
- public/Resume_Elias_Nicolas_ME.pdf is an older resume (for example, Howmet ends Aug. 2026 and the club role is "Lead Engineer"). It is not linked from the site but is still served.
- Robotic arm voice control: the site says a Python speech-recognition layer; the downloadable resume says Claude Code; the older resume says Google Gemini.

## Other
- projects.ts: the Axial Flux Motor slug is `ros2-smart-car-2`, so its page address is /projects/ros2-smart-car-2.
- Projects.tsx: the "All projects" link goes to the contact section.
