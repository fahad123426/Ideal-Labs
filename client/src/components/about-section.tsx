import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { AnimatedCounter } from "@/components/animated-counter";

export function AboutSection() {
  const { ref: titleRef, isIntersecting: titleVisible } = useIntersectionObserver();
  const { ref: contentRef, isIntersecting: contentVisible } = useIntersectionObserver();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold uet-navy mb-6" data-testid="about-title">
            About IDEAL Labs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="about-subtitle">
            A cutting-edge interdisciplinary research hub revolutionizing human-technology interaction through intelligent integration of data-driven methodologies and algorithmic innovation.
          </p>
        </div>
        
        <div
          ref={contentRef}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div className={`transition-all duration-1000 ${
            contentVisible ? "opacity-100 -translate-x-0" : "opacity-0 -translate-x-8"
          }`}>
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Advanced research laboratory with modern equipment and collaborative workspace"
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="about-image"
            />
          </div>
          
          <div className={`transition-all duration-1000 delay-200 ${
            contentVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}>
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold uet-navy mb-4" data-testid="vision-title">Vision</h3>
                <p className="text-gray-700 text-lg leading-relaxed" data-testid="vision-content">
                  To help students, faculty, researchers, and industry partners create technology that makes the world smarter, safer, and more connected by encouraging collaboration, linking academia with industry.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold uet-navy mb-4" data-testid="mission-title">Mission</h3>
                <p className="text-gray-700 text-lg leading-relaxed" data-testid="mission-content">
                  A creative research space where students and faculty use computers to solve real-world problems, exploring how machines can understand language and develop AI-driven tools for meaningful societal impact.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-uet-gold mb-2">
                    <AnimatedCounter end={30} className="text-3xl font-bold text-uet-gold" />
                  </div>
                  <p className="text-gray-600" data-testid="stat-projects">Research Projects</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-uet-gold mb-2">
                    <AnimatedCounter end={100} className="text-3xl font-bold text-uet-gold" />+
                  </div>
                  <p className="text-gray-600" data-testid="stat-students">Students Involved</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
