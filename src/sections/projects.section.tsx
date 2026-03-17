import { SectionTitle } from '../components/section-title.component';

const projects = [
	{
		title: 'IoT Motion Sensor with MQTT Control',
		type: 'Academic Project',
		description: [
			'Engineered an IoT system utilizing an ESP8266 and IR sensor to detect motion and publish data via the MQTT communication protocol.',
			'Enabled remote control of an LED through MQTT commands, utilizing the EMQX broker for reliable communication.',
		],
		techs: ['ESP8266', 'C++', 'MQTT', 'IoT Concepts'],
	},
	{
		title: 'Raspberry Pi LED Control GUI',
		type: 'Academic Project',
		description: [
			'Created a graphical user interface (GUI) in Python to control an LED connected to a Raspberry Pi’s GPIO pins.',
			'Designed an intuitive interface with real-time visual feedback of the LED’s status.',
		],
		techs: ['Python', 'Tkinter', 'Raspberry Pi', 'GPIO'],
	},
	{
		title: 'Foundational DevOps & Shell Scripting',
		type: 'ALX Program',
		description: [
			'Completed a series of exercises focused on core system engineering and DevOps concepts.',
			'Developed practical skills in command-line usage, shell scripting, file permissions, and I/O redirection in a Linux environment.',
		],
		techs: ['Linux', 'Bash', 'Shell Scripting', 'Git'],
	},
	{
		title: 'ASG Control - E-commerce Website',
		type: 'Academic Project',
		description: [
			'Developed a single-page e-commerce website for a fictional electronics and industrial components store.',
			'Built to simulate a multi-page user experience for browsing categories and viewing product details.',
		],
		techs: ['HTML', 'Tailwind CSS', 'JavaScript', 'Git'],
	},
];

export const ProjectsSection = () => {
	return (
		<section
			className='projects-section container'
			id='projects'
		>
			<div>
				<SectionTitle
					title='My'
					subTitle='PROJECTS'
				/>
			</div>
			<div className='projects-grid'>
				{projects.map((project, idx) => (
					<div
						className='project-card'
						key={idx}
					>
						<h3>{project.title}</h3>
						<span className='project-type'>{project.type}</span>
						<ul className='project-desc'>
							{project.description.map((desc, i) => (
								<li key={i}>{desc}</li>
							))}
						</ul>
						<div className='project-techs'>
							{project.techs.map((tech, i) => (
								<span
									className='tech-badge'
									key={i}
								>
									{tech}
								</span>
							))}
						</div>
					</div>
				))}
			</div>
		</section>
	);
};
