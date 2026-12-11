/** Site-wide editable settings. Leave contactEmail null until a real address is confirmed. */
export const site = {
  name: "Sewanu and Manuel Project Hub",
  shortName: "S&M Project Hub",
  tagline: "Building technology. Solving problems.",
  description:
    "A public showcase of technology projects by Sewanu and Manuel, spanning education, productivity, communication, AI infrastructure and hardware experiments.",
  contactEmail: null as string | null,
  focusAreas: [
    { title: "Education", body: "Tools that support examinations, assessment and learning workflows." },
    { title: "Productivity", body: "Apps that turn intentions into small, sustainable daily habits." },
    { title: "Communication", body: "Messaging experiences designed with privacy as a guiding goal." },
    { title: "AI & Infrastructure", body: "Experimental agents, automation and model routing." },
    { title: "Hardware & Experiments", body: "Hands-on electronics, networking and DIY technology." },
  ],
};