import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";
import Footer from "./components/Footer";
import "./App.css";

const features = [
  {
    id: 1,
    icon: "🚀",
    title: "Super Fast",
    description: "Built for speed and performance. Your product will load instantly on any device.",
  },
  {
    id: 2,
    icon: "🎨",
    title: "Beautiful Design",
    description: "Clean and modern UI that your users will love from the very first click.",
  },
  {
    id: 3,
    icon: "🔒",
    title: "Secure & Reliable",
    description: "Enterprise grade security keeping your data safe and protected always.",
  },
  {
    id: 4,
    icon: "📱",
    title: "Fully Responsive",
    description: "Works perfectly on mobile, tablet, and desktop screens of all sizes.",
  },
];

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />

      <section className="features" id="features">
        <h2>Why Choose ProductX?</h2>
        <p className="features-subtitle">Everything you need to build and grow your product</p>
        <div className="features-grid">
          {features.map((feature) => (
            <FeatureCard
              key={feature.id}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;