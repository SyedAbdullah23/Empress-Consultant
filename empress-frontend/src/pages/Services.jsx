/**
 * Services page
 * Overview of services offered by Empress Consultant
 */
function Services() {
  const services = [
    {
      title: 'Strategic Planning',
      description: 'Comprehensive strategic planning to help your business define clear goals and actionable roadmaps for success.',
      icon: '📊'
    },
    {
      title: 'Business Consulting',
      description: 'Expert advice on business operations, process optimization, and organizational development.',
      icon: '💼'
    },
    {
      title: 'Financial Advisory',
      description: 'Financial analysis, budgeting, and strategic financial planning to ensure sustainable growth.',
      icon: '💰'
    },
    {
      title: 'Market Research',
      description: 'In-depth market analysis and research to identify opportunities and understand your competitive landscape.',
      icon: '🔍'
    },
    {
      title: 'Project Management',
      description: 'Professional project management services to ensure your initiatives are delivered on time and within budget.',
      icon: '📋'
    },
    {
      title: 'Training & Development',
      description: 'Customized training programs to enhance your team\'s skills and capabilities.',
      icon: '🎓'
    }
  ]

  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-primary">Our Services</h1>
          <p className="text-lg text-text max-w-2xl mx-auto">
            We offer a comprehensive range of consulting services designed to help your business succeed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold mb-3 text-primary">{service.title}</h3>
              <p className="text-text leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-lg text-text mb-6">
            Interested in learning more about how we can help your business?
          </p>
          <a href="/contact" className="btn-primary">
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  )
}

export default Services

