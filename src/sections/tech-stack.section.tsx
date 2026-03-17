import { BsCpu, BsTools } from 'react-icons/bs';
import {
	FaDocker,
	FaGitAlt,
	FaGithub,
	FaHtml5,
	FaLinux,
	FaMicrochip,
	FaPython,
	FaVideo,
} from 'react-icons/fa';
import {
	SiAdobeillustrator,
	SiAdobephotoshop,
	SiC,
	SiCplusplus,
	SiFirebase,
	SiGnubash,
	SiKubernetes,
	SiMqtt,
	SiRaspberrypi,
} from 'react-icons/si';

import { GlowBox } from '../components/glow-box';
import { SectionTitle } from '../components/section-title.component';

const techs = [
	{
		heading: 'Programming',
		items: [
			{
				title: 'C',
				icon: <SiC color='rgb(168, 185, 204)' />,
				color: 'rgba(168, 185, 204, 0.4)',
			},
			{
				title: 'C++',
				icon: <SiCplusplus color='rgb(0, 89, 156)' />,
				color: 'rgba(0, 89, 156, 0.4)',
			},
			{
				title: 'Python',
				icon: <FaPython color='rgb(55, 118, 171)' />,
				color: 'rgba(55, 118, 171, 0.4)',
			},
			{
				title: 'Bash Scripting',
				icon: <SiGnubash color='rgb(78, 170, 37)' />,
				color: 'rgba(78, 170, 37, 0.4)',
			},
			{
				title: 'HTML',
				icon: <FaHtml5 color='rgb(227, 79, 38)' />,
				color: 'rgba(227, 79, 38, 0.4)',
			},
		],
	},
	{
		heading: 'Embedded & IoT',
		items: [
			{
				title: 'Embedded Linux',
				icon: <FaLinux color='rgb(252, 204, 34)' />,
				color: 'rgba(252, 204, 34, 0.4)',
			},
			{
				title: 'ESP8266',
				icon: <BsCpu color='rgb(255, 255, 255)' />,
				color: 'rgba(255, 255, 255, 0.4)',
			},
			{
				title: 'Raspberry Pi',
				icon: <SiRaspberrypi color='rgb(197, 26, 74)' />,
				color: 'rgba(197, 26, 74, 0.4)',
			},
			{
				title: 'MQTT',
				icon: <SiMqtt color='rgb(102, 0, 102)' />,
				color: 'rgba(102, 0, 102, 0.4)',
			},
		],
	},
	{
		heading: 'DevOps & Cloud',
		items: [
			{
				title: 'Linux',
				icon: <FaLinux color='rgb(252, 204, 34)' />,
				color: 'rgba(252, 204, 34, 0.4)',
			},
			{
				title: 'Git',
				icon: <FaGitAlt color='rgb(240, 80, 50)' />,
				color: 'rgba(240, 80, 50, 0.4)',
			},
			{
				title: 'GitHub',
				icon: <FaGithub color='rgb(255, 255, 255)' />,
				color: 'rgba(255, 255, 255, 0.4)',
			},
			{
				title: 'Docker',
				icon: <FaDocker color='rgb(36, 150, 237)' />,
				color: 'rgba(36, 150, 237, 0.4)',
			},
			{
				title: 'Kubernetes',
				icon: <SiKubernetes color='rgb(50, 108, 229)' />,
				color: 'rgba(50, 108, 229, 0.4)',
			},
			{
				title: 'Firebase',
				icon: <SiFirebase color='rgb(255, 202, 40)' />,
				color: 'rgba(255, 202, 40, 0.4)',
			},
		],
	},
	{
		heading: 'Engineering Tools',
		items: [
			{
				title: 'AutoCAD',
				icon: <BsTools color='rgb(6, 150, 215)' />,
				color: 'rgba(6, 150, 215, 0.4)',
			},
			{
				title: 'SolidWorks',
				icon: <BsTools color='rgb(221, 56, 56)' />,
				color: 'rgba(221, 56, 56, 0.4)',
			},
			{
				title: 'Proteus',
				icon: <FaMicrochip color='rgb(0, 153, 0)' />,
				color: 'rgba(0, 153, 0, 0.4)',
			},
		],
	},
	{
		heading: 'Creative & Misc',
		items: [
			{
				title: 'Photoshop',
				icon: <SiAdobephotoshop color='rgb(49, 168, 255)' />,
				color: 'rgba(49, 168, 255, 0.4)',
			},
			{
				title: 'Illustrator',
				icon: <SiAdobeillustrator color='rgb(255, 154, 0)' />,
				color: 'rgba(255, 154, 0, 0.4)',
			},
			{
				title: 'Video Editing',
				icon: <FaVideo color='rgb(255, 255, 255)' />,
				color: 'rgba(255, 255, 255, 0.4)',
			},
		],
	},
];

export const TechStack = () => {
	return (
		<section
			className='tech-stack'
			id='tech-stack'
		>
			<div className='tech-grid'>
				{techs.map((tech, index) => (
					<div key={index}>
						<p>{tech.heading}</p>
						<div className='tech-row'>
							{tech.items.map((item, index) => (
								<GlowBox
									key={index}
									icon={item.icon}
									color={item.color}
									title={item.title}
								/>
							))}
						</div>
					</div>
				))}
			</div>
			<div>
				<SectionTitle
					title='Tech'
					subTitle='SET'
				/>
			</div>
		</section>
	);
};
