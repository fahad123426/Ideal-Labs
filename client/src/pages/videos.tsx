import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { Play, Calendar, Clock, Eye, Users, Target, Lightbulb } from "lucide-react";

// Single introductory video - replace with your actual video details
const introVideo = {
  id: "1",
  title: "Welcome to IDEAL Labs",
  description: "Discover how IDEAL Labs at UET Lahore is pioneering interdisciplinary research in Intelligence, Data, Engineering, Algorithms, and Language to create technology that makes the world smarter, safer, and more connected.",
  thumbnail: "/Thumbnail.png", 
  duration: "2:11",
  views: "",
  date: "2025-08-15",
  videoUrl: "/IDEAL_Animation.mp4", 
  isLocalVideo: true // Flag to determine if it's a local video
};

const highlights = [
  {
    icon: Target,
    title: "Our Mission",
    description: "Creating innovative solutions that bridge academia and industry for real-world impact."
  },
  {
    icon: Users,
    title: "Our Team", 
    description: "Talented researchers, students, and faculty working together on cutting-edge projects."
  },
  {
    icon: Lightbulb,
    title: "Our Innovation",
    description: "Pioneering research across AI, data science, engineering, algorithms, and language technologies."
  }
];

export default function Videos() {
  const { ref: titleRef, isIntersecting: titleVisible } = useIntersectionObserver();
  const { ref: videoRef, isIntersecting: videoVisible } = useIntersectionObserver();
  const { ref: highlightsRef, isIntersecting: highlightsVisible } = useIntersectionObserver();
  
  const handleVideoClick = () => {
    if (introVideo.isLocalVideo) {
      // Create a modal or fullscreen video player for local video
      const videoElement = document.createElement('video');
      videoElement.src = introVideo.videoUrl;
      videoElement.controls = true;
      videoElement.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        max-width: 90vw;
        max-height: 90vh;
        z-index: 9999;
        background: black;
      `;
      
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 9998;
      `;
      
      const closePlayer = () => {
        document.body.removeChild(overlay);
        document.body.removeChild(videoElement);
      };
      
      overlay.onclick = closePlayer;
      videoElement.onended = closePlayer;
      
      document.body.appendChild(overlay);
      document.body.appendChild(videoElement);
      videoElement.play();
    } else {
      window.open(introVideo.videoUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 bg-gradient-to-br from-[var(--uet-navy)] to-[var(--uet-teal)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={titleRef as any}
            className={`text-center transition-all duration-1000 ${
              titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h1 className="text-4xl lg:text-6xl font-bold mb-6" data-testid="videos-page-title">
              Introduction Video
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8" data-testid="videos-page-subtitle">
              Get to know IDEAL Labs through our introductory video showcasing our mission, vision, and groundbreaking research.
            </p>
          </div>
        </div>
      </section>

      {/* Main Video Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card
            ref={videoRef as any}
            className={`bg-white shadow-2xl transition-all duration-1000 ${
              videoVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <CardContent className="p-0">
              <div className="relative cursor-pointer group" onClick={handleVideoClick}>
                <img
                  src={introVideo.thumbnail}
                  alt={introVideo.title}
                  className="w-full h-64 md:h-96 lg:h-[500px] object-cover rounded-t-lg"
                  data-testid="intro-video-thumbnail"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-all rounded-t-lg">
                  <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="text-[var(--uet-navy)] w-8 h-8 ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-black/80 text-white px-3 py-2 rounded text-lg font-medium">
                  {introVideo.duration}
                </div>
              </div>
              
              <div className="p-8">
                <h2 className="text-3xl font-bold uet-navy mb-4" data-testid="intro-video-title">
                  {introVideo.title}
                </h2>
                
                <p className="text-gray-600 text-lg mb-6 leading-relaxed" data-testid="intro-video-description">
                  {introVideo.description}
                </p>
                
                <div className="flex items-center justify-between text-gray-500 mb-6">
                  <div className="flex items-center space-x-6">
                    {/* <div className="flex items-center">
                      <Eye className="w-5 h-5 mr-2" />
                      <span className="text-lg">{introVideo.views} views</span>
                    </div> */}
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 mr-2" />
                      <span className="text-lg">{introVideo.duration}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2" />
                      <span className="text-lg">{new Date(introVideo.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                
                <Button
                  onClick={handleVideoClick}
                  className="w-full bg-[var(--uet-navy)] text-white hover:bg-[var(--uet-navy-dark)] py-4 text-lg font-semibold"
                  data-testid="watch-intro-video"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Watch Introduction Video
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={highlightsRef as any}
            className={`text-center mb-12 transition-all duration-1000 ${
              highlightsVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-3xl lg:text-4xl font-bold uet-navy mb-6" data-testid="highlights-title">
              What You'll Learn
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="highlights-subtitle">
              Our introduction video covers the key aspects that make IDEAL Labs a leading research institution.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => (
              <HighlightCard key={highlight.title} highlight={highlight} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function HighlightCard({ highlight, index }: { highlight: typeof highlights[0]; index: number }) {
  const { ref, isIntersecting } = useIntersectionObserver();
  const Icon = highlight.icon;

  return (
    <Card
      ref={ref as any}
      className={`bg-gray-50 card-hover transition-all duration-1000 ${
        isIntersecting ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
      data-testid={`highlight-card-${highlight.title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <CardContent className="p-8 text-center">
        <div className="w-16 h-16 bg-[var(--uet-navy)] rounded-xl flex items-center justify-center mx-auto mb-6">
          <Icon className="text-white w-8 h-8" />
        </div>
        <h3 className="text-2xl font-bold uet-navy mb-4" data-testid={`highlight-title-${highlight.title.toLowerCase().replace(/\s+/g, '-')}`}>
          {highlight.title}
        </h3>
        <p className="text-gray-600" data-testid={`highlight-description-${highlight.title.toLowerCase().replace(/\s+/g, '-')}`}>
          {highlight.description}
        </p>
      </CardContent>
    </Card>
  );
}