export default function About() {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-secondary-900 mb-4">
            About <span className="text-gradient">Nepa Futsal</span>
          </h1>
          <p className="text-xl text-secondary-600 max-w-2xl mx-auto">
            The ultimate futsal reservation system designed to make booking courts simple, 
            efficient, and enjoyable for everyone.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-2xl font-semibold text-secondary-900 mb-4">
              Our Mission
            </h2>
            <p className="text-secondary-600 mb-6">
              We believe that everyone should have easy access to quality futsal facilities. 
              Our platform bridges the gap between players and courts, making it simple to 
              book, manage, and enjoy the beautiful game.
            </p>
            <p className="text-secondary-600">
              Whether you're a casual player looking for a quick game or a serious team 
              planning regular training sessions, Nepa Futsal provides the tools you need 
              to focus on what matters most - playing futsal.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-secondary-900 mb-4">
              What We Offer
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-secondary-600">Instant online court booking</span>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-secondary-600">Real-time availability tracking</span>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-secondary-600">Comprehensive reservation management</span>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-secondary-600">Secure payment processing</span>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="text-secondary-600">Mobile-responsive design</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Features Section */}
        <div className="card mb-16">
          <h2 className="text-2xl font-semibold text-secondary-900 mb-8 text-center">
            Key Features
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">Quick Booking</h3>
              <p className="text-secondary-600 text-sm">
                Book your preferred court in seconds with our streamlined reservation process
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">Smart Management</h3>
              <p className="text-secondary-600 text-sm">
                Keep track of all your reservations and manage your bookings effortlessly
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-2">Lightning Fast</h3>
              <p className="text-secondary-600 text-sm">
                Built with modern technology for optimal performance and user experience
              </p>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="card">
          <h2 className="text-2xl font-semibold text-secondary-900 mb-6">
            Built with Modern Technology
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-3">Frontend</h3>
              <ul className="space-y-2 text-secondary-600">
                <li>• React.js with modern hooks</li>
                <li>• Tailwind CSS for styling</li>
                <li>• React Router for navigation</li>
                <li>• Responsive design principles</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-secondary-900 mb-3">Backend</h3>
              <ul className="space-y-2 text-secondary-600">
                <li>• Node.js with Express</li>
                <li>• MySQL database</li>
                <li>• JWT authentication</li>
                <li>• RESTful API design</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
