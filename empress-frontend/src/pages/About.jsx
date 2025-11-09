/**
 * About page
 * Information about Empress Consultant
 */
function About() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-primary text-center">About Us</h1>
          
          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4 text-primary">Who We Are</h2>
              <p className="text-text mb-4 leading-relaxed">
                Empress Consultant is a leading consulting firm dedicated to helping businesses 
                navigate complex challenges and achieve sustainable growth. With a team of 
                experienced professionals, we provide strategic guidance and practical solutions 
                tailored to your unique needs.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4 text-primary">Our Mission</h2>
              <p className="text-text mb-4 leading-relaxed">
                Our mission is to empower businesses with the knowledge, strategies, and support 
                they need to thrive in today's competitive landscape. We believe in building 
                long-term partnerships with our clients, focusing on their success as our own.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-2xl font-semibold mb-4 text-primary">Our Values</h2>
              <ul className="list-disc list-inside space-y-2 text-text">
                <li><strong>Integrity:</strong> We conduct business with the highest ethical standards</li>
                <li><strong>Excellence:</strong> We strive for excellence in every project we undertake</li>
                <li><strong>Innovation:</strong> We embrace innovative solutions and cutting-edge strategies</li>
                <li><strong>Client Focus:</strong> Your success is our priority</li>
                <li><strong>Collaboration:</strong> We work closely with you to achieve shared goals</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4 text-primary">Why Choose Us</h2>
              <p className="text-text mb-4 leading-relaxed">
                With years of industry experience and a proven track record of success, Empress 
                Consultant stands out as a trusted partner for businesses seeking expert guidance. 
                Our comprehensive approach, attention to detail, and commitment to results make 
                us the ideal choice for your consulting needs.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About

