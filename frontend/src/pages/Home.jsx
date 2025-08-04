import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Welcome to <span className="text-yellow-300">Nepa Futsal</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto animate-slide-up">
              The ultimate futsal reservation system. Book your favorite court, manage your games, 
              and enjoy the beautiful game with ease.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
              {!isAuthenticated ? (
                <>
                  <Link 
                    to="/register" 
                    className="bg-white text-primary-700 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg text-lg transition-all duration-200 shadow-large hover:shadow-xl"
                  >
                    Get Started
                  </Link>
                  <Link 
                    to="/login" 
                    className="border-2 border-white text-white hover:bg-white hover:text-primary-700 font-semibold py-3 px-8 rounded-lg text-lg transition-all duration-200"
                  >
                    Sign In
                  </Link>
                </>
              ) : (
                <Link 
                  to="/reservations" 
                  className="bg-white text-primary-700 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg text-lg transition-all duration-200 shadow-large hover:shadow-xl"
                >
                  Book Now
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
              Why Choose Nepa Futsal?
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Experience the future of futsal court management with our comprehensive platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-hover text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Easy Booking</h3>
              <p className="text-secondary-600">
                Book your favorite court in seconds with our intuitive reservation system. 
                Real-time availability and instant confirmations.
              </p>
            </div>

            <div className="card-hover text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Smart Management</h3>
              <p className="text-secondary-600">
                Keep track of all your reservations, manage your team, and view your booking history 
                in one convenient dashboard.
              </p>
            </div>

            <div className="card-hover text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-secondary-900 mb-3">Lightning Fast</h3>
              <p className="text-secondary-600">
                Built with modern technology for blazing fast performance. 
                No more waiting around - get your court booked instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="animate-bounce-gentle">
              <div className="text-4xl font-bold text-primary-600 mb-2">1000+</div>
              <div className="text-secondary-600">Happy Players</div>
            </div>
            <div className="animate-bounce-gentle" style={{ animationDelay: '0.5s' }}>
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-secondary-600">Games Played</div>
            </div>
            <div className="animate-bounce-gentle" style={{ animationDelay: '1s' }}>
              <div className="text-4xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-secondary-600">Availability</div>
            </div>
            <div className="animate-bounce-gentle" style={{ animationDelay: '1.5s' }}>
              <div className="text-4xl font-bold text-primary-600 mb-2">99%</div>
              <div className="text-secondary-600">Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Playing?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of players who trust FutsalPro for their futsal court bookings
          </p>
          {!isAuthenticated ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/register" 
                className="bg-white text-primary-700 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg text-lg transition-all duration-200"
              >
                Create Account
              </Link>
              <Link 
                to="/about" 
                className="border-2 border-white text-white hover:bg-white hover:text-primary-700 font-semibold py-3 px-8 rounded-lg text-lg transition-all duration-200"
              >
                Learn More
              </Link>
            </div>
          ) : (
            <Link 
              to="/reservations" 
              className="bg-white text-primary-700 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg text-lg transition-all duration-200 inline-block"
            >
              Book Your Court
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
