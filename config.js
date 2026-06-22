const config = {
  url: 'https://test.netlify.app/',
  formData: {
    name: 'Nimrod Jones',
    email: 'nimrod@example.com',
    phone: '0501234567',
    company: 'Jones Automation',
    website: 'https://jonesautomation.com',
    employees: '51-500'
  },
  screenshots: {
    beforeClick: 'screenshot-before.png',
    afterClick: 'screenshot-after.png'
  }
};

module.exports = config;