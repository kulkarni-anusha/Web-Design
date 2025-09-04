import './Experience.css';
import Panel from '../panel/Panel';
import Panel1 from "../../images/panel1.jpg";
import Panel2 from "../../images/panel2.jpg";
import Panel3 from "../../images/panel3.jpg";
import Panel4 from "../../images/panel4.jpg";

function Experience() {
  const panel = [
    {
      path: Panel1,
      alt: "Person's hands typing on a laptop keyboard viewed from above with a wooden desk surface visible",
      title: 'Lead',
      company: 'Google Developer Groups(GDG) on campus Northeastern University',
      dateRange: 'Sep 2024 - Present',
      responsibilities: [
        'Manage a core team of 12 student leaders, delegating tasks and ensuring timely project completion through effective leadership',
        'Track and optimize KPIs and marketing strategies, driving event success and engagement of over 50 NEU students',
        'Plan and execute technical workshops, hackathons, and conferences to enhance student development on campus',
        'Cultivate strategic partnerships with industry leaders and coordinate with university departments for comprehensive event planning',
        'Develop and manage annual event schedules and budgets, ensuring efficient resource allocation and maximum impact',
        'Implement feedback mechanisms to continuously improve event quality and member satisfaction, resulting in sustained community growth'
      ],
    },
    {
      path: Panel2,
      alt: "Side view of a person working at a desk with a laptop and tablet, sitting by a window in a well-lit workspace",
      title: 'Vice President',
      company: 'Aspiring Product Managers Club at Northeastern University',
      dateRange: 'Sep 2023 - Present',
      responsibilities: [
        'Drive strategic initiatives and organize skill-building events, fostering a collaborative environment for aspiring product managers',
        'Lead interactive workshops and panel discussions to enhance members understanding of product management principles and methodologies',
        'Develop and implement mentorship programs connecting students with industry professionals to facilitate career guidance and networking',
        'Create and maintain documentation of best practices, case studies, and learning resources for club members',
        'Coordinate cross-functional teams for product management competitions and hackathons, resulting in increased member engagement',
        'Establish partnerships with product-focused companies to provide internship opportunities and industry exposure for club members'
      ],
    },
    {
      path: Panel3,
      alt: "Close-up shot of hands typing on a laptop keyboard, person wearing a beige/brown sweater, photographed in warm lighting",
      title: 'Web Developer',
      company: 'Bharat Electronics Limited',
      dateRange: 'Feb 2021 - Feb 2022 ',
      responsibilities: [
        'Designed and developed responsive web pages for AYUSH hospitals of India',
        'Developed a dashboard with various KPIs to ensure the efficiency and quality of the website',
        'Worked with the strategy and product teams to finalize the specifications and functional requirements of the website',
        'Created databases and compiled back-end services for smooth functioning of the web application',
        'Enhanced the performance of the web application by reducing API calls, securing broken links and optimizing database tables and associated SQL queries',
        'Ensured/monitored the error-free functioning of the website'
      ],
    },
    {
      path: Panel4,
      alt: "Close-up view of hands typing on a laptop keyboard in dim lighting conditions, focused on the keyboard and hands",
      title: 'Resolution Expert',
      company: 'Dell International Services Pvt. Ltd',
      dateRange: 'July 2019 - June 2020',
      responsibilities: [
        'Responsible for ensuring smooth delivery of software and hardware solutions to customers',
        'Implemented and established several protocols to limit the number of issues customers could face',
        'Developed a dashboard with various KPIs that tracked such issues, the cause of the problem, associated wait times depending on the teams bandwidth',
        'Proactively engaged multiple teams to resolve issues of customers',
        'Responsible for a team whos customer satisfaction score was amongst the highest in the company',
        'Spearheaded the development of establishing proper protocols for configuring operating systems and ensured smooth delivery of more than 10K devices to satisfied customers'
      ],
    },
  ];

  return (
    <div
      role="region"
      aria-label="Experience section"
    >
      <h2 id="experience-heading">My Experience</h2>
      <main
        className="panels"
        role="list"
        aria-labelledby="experience-heading"
      >
        {panel.map((item, index) => (
          <Panel
            key={index}
            path={item.path}
            alt={item.alt}
            title={item.title}
            company={item.company}
            dateRange={item.dateRange}
            responsibilities={item.responsibilities}
            aria-label={`${item.title} at ${item.company}`}
          />
        ))}
      </main>
    </div>
  );
}

export default Experience;