import { SectionTitle } from '../components/section-title.component';

const timeline = [
	{
		title: 'Education',
		items: [
			{
				title: 'Bachelor of Communication and Computer Engineering',
				place: 'El Shorouk Academy, Cairo, Egypt',
				timePeriod: 'Expected July 2028',
				description: '',
			},
		],
	},
	{
		title: 'Certifications & Workshops',
		items: [
			{
				title: 'Embedded Linux Course (96 Hours)',
				place: 'Orange Digital Center',
				timePeriod: 'Dec 2024',
				description: '',
			},
			{
				title: 'Python Workshop',
				place: 'EME | Sector B5',
				timePeriod: 'Aug 2024',
				description: '',
			},
			{
				title: 'Raspberry Pi Workshop',
				place: 'EME | Sector B5',
				timePeriod: 'Jul 2024',
				description: '',
			},
			{
				title: 'C++ Programming Workshop',
				place: 'Creativa Innovation Hub',
				timePeriod: 'Sep 2023',
				description: '',
			},
			{
				title: 'Solidworks',
				place: 'EME | Sector B5',
				timePeriod: 'Expected Jun 2025',
				description: '',
			},
		],
	},
	{
		title: 'Languages',
		items: [
			{
				title: 'Arabic',
				place: 'Native',
				timePeriod: '',
				description: '',
			},
			{
				title: 'English',
				place: 'Upper Intermediate (B2)',
				timePeriod: '',
				description: '',
			},
			{
				title: 'German',
				place: 'Intermediate (B1)',
				timePeriod: '',
				description: '',
			},
			{
				title: 'Japanese',
				place: 'Beginner (N5)',
				timePeriod: '',
				description: '',
			},
		],
	},
];

export const AboutMe = () => {
	return (
		<section
			className='about-me container'
			id='about-me'
		>
			<div>
				<SectionTitle
					title='About'
					subTitle='ME'
				/>
			</div>
			<div>
				<div className='intro'>
					<p style={{ marginTop: '20px' }}>
						👋 Hey, I'm AbdAllah Amr Ali Hussein.
					</p>
					<p>
						Highly motivated Communication and Computer Engineering student with
						a strong foundation in <strong>C/C++</strong>,{' '}
						<strong>Python</strong>, and <strong>Embedded Linux</strong>.
						Seeking an internship (Embedded Systems / AI tracks) to apply my
						hands-on technical skills in microcontrollers, communication
						protocols, and software development.
					</p>
					<p>
						Fully committed to professional discipline, long-term technical
						growth, and eager to contribute to an innovative team environment.
					</p>
				</div>
				<div>
					{timeline.map(({ items, title }, idx) => (
						<div
							className='timeline'
							key={idx}
						>
							<h1>{title}</h1>
							{items.map(({ title, place, timePeriod, description }, idx) => (
								<div
									className='timeline-list'
									key={idx}
								>
									<div className='timeline-item'>
										<p className='designation'>{title}</p>
										{(place || timePeriod) && (
											<p className='place'>
												{place} {place && timePeriod ? '|' : ''} {timePeriod}
											</p>
										)}
										{description && (
											<div className='timeline-description'>{description}</div>
										)}
									</div>
								</div>
							))}
						</div>
					))}
				</div>
			</div>
		</section>
	);
};
