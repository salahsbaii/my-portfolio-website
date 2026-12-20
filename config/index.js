// Central place for application settings.
// Everything else in the app imports from here instead of reading process.env directly.

const config = {
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  email: {
    resendApiKey: process.env.RESEND_API_KEY,
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_TO,
  },
  site: {
    // Centralize personal content here so it is easy to update.
    name: process.env.SITE_NAME || 'Sbai Salah',
    description:
      process.env.SITE_DESCRIPTION ||
      'Sbai Salah is a Computer Science Student specializing in Big Data.',
    title: 'Computer Science Student',
    field: 'Big Data',
    introduction:
      'I am a computer science student specializing in Big Data. I am interested in technology, programming, data, and developing my technical skills.',
    about: {
      introduction:
        'I am a second-year Computer Science student building a focused path in Big Data and data-driven technologies.',
      biography:
        'I am a second-year Computer Science student at the Higher Institute of Computer Science and Multimedia of Sfax, University of Sfax. My academic interests include Big Data, programming, and data analysis. I am motivated to develop my technical skills and grow toward a career in data science.',
      university: 'University of Sfax',
      institution: 'The higher Institute of Computer Science and Multimedia of Sfax',
      degree: 'bachelor-computer science',
      academicYear: 'Second year 2/3 ',
      interests: ['Big Data', 'Programming', 'Data Analysis','vibe coding','coding', 'Data Science'],
      careerObjective: 'Become a Data Scientist',
      languages: ['Arabic', 'French', 'English'],
    },
    cvPath: '/documents/Sbai-Salah-CV.pdf',
    profileImage: '/images/profile.jpeg',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'Java',
      'PHP',
      'Python',
      'Oracle SQL',
      'Node.js',
      'MongoDB',
      'Flutter',
      'WordPress',
    ],
    social: {
      // Replace these clearly marked placeholders with your real links.
      github: 'https://github.com/salahsbaii',
      linkedin: 'https://www.linkedin.com/in/salah-sbai-033392366?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      email: 'sbaisalah123@gmail.com',
    },
  },
};

config.isProduction = config.env === 'production';

module.exports = config;
