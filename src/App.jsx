// Top-level section order for "The Darkroom" portfolio (Phase 1A: Hero + Clothingg only).
// Edit section composition order here; Phase 1B adds remaining sections and Menu.
import { profile } from './content/profile';
import { featuredProjects } from './content/projects';
import Hero from './sections/Hero/Hero';
import FeaturedWork from './sections/FeaturedWork/FeaturedWork';

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        {profile.ui.skipToContent}
      </a>
      <main id="main-content">
        <Hero />
        <FeaturedWork projects={[featuredProjects[0]]} />
      </main>
    </>
  );
}
