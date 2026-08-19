import { Helmet } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Features from './components/Features'
import CarsFleet from './components/CarsFleet'
import Location from './components/Location'
import ContactUs from './components/ContactUs'
import Welcome from './components/Welcome'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Helmet>
        <title>Prime Auto | Car Workshop & Showroom in Barzeh, Damascus</title>
        <meta
          name="description"
          content="Prime Auto is a trusted car workshop and showroom in Barzeh, Damascus offering certified repairs, full inspections, and a hand-picked fleet of reconditioned cars."
        />
        <meta
          name="keywords"
          content="car workshop Damascus, Barzeh mechanic, car repair Syria, used cars Damascus, Prime Auto"
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.primeauto-dmg.com/" />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="Prime Auto | Car Workshop & Showroom in Barzeh, Damascus" />
        <meta
          property="og:description"
          content="Certified repairs, full inspections, and a hand-picked fleet of reconditioned cars in Barzeh, Damascus."
        />
        <meta
          property="og:image"
          content="https://images.pexels.com/photos/31192019/pexels-photo-31192019.jpeg?auto=compress&cs=tinysrgb&w=1200"
        />
        <meta property="og:locale" content="en_US" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Prime Auto | Car Workshop & Showroom in Barzeh, Damascus" />
        <meta
          name="twitter:description"
          content="Certified repairs, full inspections, and a hand-picked fleet of reconditioned cars in Barzeh, Damascus."
        />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'AutoRepair',
            name: 'Prime Auto',
            image:
              'https://images.pexels.com/photos/31192019/pexels-photo-31192019.jpeg',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Al-Wehda Street, Barzeh',
              addressLocality: 'Damascus',
              addressCountry: 'SY',
            },
            telephone: '+963900000000',
            openingHours: 'Sa,Su,Mo,Tu,We,Th 08:00-19:00',
          })}
        </script>
      </Helmet>

      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Features />
        <CarsFleet />
        <Location />
        <ContactUs />
        <Welcome />
      </main>
      <Footer />
    </>
  )
}
