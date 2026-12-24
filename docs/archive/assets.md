# Image and PDF inventory

Taken at commit 8a4468e, before the directory cleanup. "Referenced" means a path in app/, components/, data/ or docs/design/*.md; line numbers refer to that commit. Matching is case-sensitive, as on the Linux build host.

| File | Bytes | Format and size | Referenced at | sha256 |
|---|---|---|---|---|
| Resume_Elias_Nicolas_ME.pdf | 110724 | PDF | unreferenced (byte-identical to public/Resume_Elias_Nicolas_ME.pdf) | 43032134c604a65fb8848aa36a99e04f9d45fd0d519b90cb7100e45d1f07381d |
| docs/design/Portfolio_Inspiration.pdf | 5482310 | PDF | docs/design/portfolio-inspiration-brief.md:3 | 6e06d8a18fb65879bb842ea192259ec54a28ebba2d25f53f632ea2ad94f679aa |
| public/Resume_Elias_Nicolas_ME.pdf | 110724 | PDF | unreferenced (byte-identical to Resume_Elias_Nicolas_ME.pdf) | 43032134c604a65fb8848aa36a99e04f9d45fd0d519b90cb7100e45d1f07381d |
| public/about_me/Updated Portfolio Resume - EN.pdf | 107980 | PDF | components/sections/Contact.tsx:132 | d55fb0ec35c299273a96a7a8e31622cb059a4442e53b8379878a6e932a15bc43 |
| public/about_me/portfolio.JPG | 250213 | JPEG 563x1000 | components/sections/About.tsx:105 (case mismatch, see note) | 9467656796448e8e9bb4f368f1d960b75ccc396c1f326c58da4810300a641061 |
| public/about_me/portfolio_b.png | 3308921 | PNG 2316x3088 | components/sections/About.tsx:105 | c96847b522e58e12c2b93ff14e09321859e67ccf369d6d7ae38274eddee18d0c |
| public/about_me/portfolio_c.png | 6716112 | PNG 3024x4032 | components/sections/About.tsx:105 | 87e849e4faba8412ee6aae0017cd7a74570b8a6c8ccaf3b6c432dada45fb9d8f |
| public/projects/arm/FEA.jpg | 174287 | PNG 846x608 | data/projects.ts:68 | ed39f0a487bf60962a62743f3a36fb8b14a82d65603b1b72e8b36202cabd4e44 |
| public/projects/arm/arm_model.png | 334345 | PNG 1422x988 | data/projects.ts:68 | 38a33b25f78a4e3298afd35b6a5e5e36fe41b049c71a2da25af47633b81c2c07 |
| public/projects/arm/circuit_image.png | 787845 | PNG 3000x2624 | unreferenced | 87c9b40cfd3348496bee2f0cd2c2726b36474a092af5516d4aacc8abbd552b0a |
| public/projects/car/car_cv.png | 1638455 | PNG 1116x812 | data/projects.ts:112 | 04547846b52818c210f546eca0f3901843f76e2d4c8a177675530afbb009bcf9 |
| public/projects/car/car_demo.jpg | 516269 | JPEG 1920x1280 | data/projects.ts:112 | 5e694d685062093ddcb970c3b17273f0d92551667f95f23b9929acba7bf23d36 |
| public/projects/car/car_group.jpg | 474074 | JPEG 1920x1280 | data/projects.ts:112 | f93176cbaa2766d2174100656cc5416733dcc75e586c6f0131c5ce13a3546b6d |
| public/projects/drone/Drone_Disassembled.png | 662550 | PNG 748x468 | data/projects.ts:83 | 91a6e5fe7185b7b2a6e78b41ffec384d5c11a19540e61f625533a0ca350e4fe7 |
| public/projects/flux/flux_a.png | 118580 | PNG 724x494 | data/projects.ts:126 | 5bf15df08df0fb1f1ad9b8a55d8321fbca95c31b22484d8817cda589f7d7d616 |
| public/projects/flux/flux_b.png | 521067 | PNG 1606x1060 | data/projects.ts:126 | 01bf535b0f388ddc2c3d32d7218b67449e2239308732fa36f13774ada270bded |
| public/projects/flux/flux_c.png | 3743998 | PNG 1662x1360 | data/projects.ts:126 | 5fedcf2d1069094e37a4f2cf7d9faadfccb714fe88d7108ca8846d394de5ee50 |
| public/projects/heart/heart_dashboard.jpg | 51249 | JPEG 1239x527 | data/projects.ts:40 | 237294e00fa75766fc7a9c4c517267699c56b6fd81e5a4b733283325f56b29f8 |
| public/projects/heart/heart_roc.png | 52459 | PNG 629x564 | data/projects.ts:40 | 8f437668817838953025a976925cddc7cf050455b0c1b2ab3f20fa9eb343c8ac |
| public/projects/heart/heart_tree.jpg | 38654 | JPEG 1033x531 | data/projects.ts:40 | 1ea4a38cb2f11a34bf6454601fec790f04bd5145c124dd3890433997f2cabd6c |
| public/projects/hexapod/hexapod_cad.jpg | 112419 | JPEG 1170x844 | data/projects.ts:54 | 0ba63a92e85bd897a53d9443f0c5c76155c7d9c538decc0960a8eb370fa36f8b |
| public/projects/hexapod/hexapod_print.png | 4371091 | PNG 3011x2258 | data/projects.ts:54 | d23800595af5cd24e0ab4c8ca3c35cc9cb30f2dc516b51135fa24354e8dc5230 |
| public/projects/japan/japan.png | 297283 | PNG 2082x1420 | data/projects.ts:97 | edc6fe45994fce2c2db7a72c9cb82c19304123cd3a750cdd3e972f76cac95b82 |
| public/projects/rocket/rocket_assembly.jpg | 66530 | JPEG 508x670 | data/projects.ts:26 | 2a5d78fe92093e26dfd31f098ebec8329166e1a70cea8e8c2e4e85724d9c9679 |
| public/projects/rocket/rocket_cad.jpg | 28467 | JPEG 821x616 | data/projects.ts:26 | ed62f8b2254fb9335b433a4886ba99f466a4f75e8a8eca9362cf642ee2ddab79 |
| public/projects/rocket/rocket_cfd.jpg | 30696 | JPEG 824x452 | data/projects.ts:26 | 93388573f61238fca97bdfb729c1bf2edf0825b55af6ea36fb83ad9b776fa6e3 |

## Notes

- public/about_me/portfolio.JPG was referenced as portfolio.jpg, so it did not load on a case-sensitive host. The cleanup corrected the reference in components/sections/About.tsx.
- Resume_Elias_Nicolas_ME.pdf at the repository root was removed; the identical copy remains at public/Resume_Elias_Nicolas_ME.pdf.
- public/projects/arm/FEA.jpg contains PNG data despite its extension. It was left unchanged.
- public/projects/heart/heart_dashboard.jpg shows an illustration credited inside the image to Patrick J. Lynch, CC BY 2.5.
- All images were viewed: each is a photo, CAD render, simulation, chart, schematic or app screenshot. None is a placeholder.
