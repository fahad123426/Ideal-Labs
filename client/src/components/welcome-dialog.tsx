import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export function WelcomeDialog() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-5xl w-[95vw] max-h-[85vh] p-0 gap-0 overflow-hidden">
        <div className="flex flex-col md:flex-row h-full max-h-[85vh]">
          {/* Desktop sidebar */}
          <div className="hidden md:flex flex-col bg-[#184282] w-64 lg:w-72 shrink-0 px-6 py-8 items-center justify-center text-center text-white">
            <div className="bg-white p-3 rounded-lg shadow-lg">
              <img
                src="/khaldoon.jpg"
                alt="Dr. Syed Khaldoon Khurshid"
                className="w-44 lg:w-48 aspect-[3/4] object-cover rounded-sm"
              />
            </div>
            <div className="mt-6 space-y-1.5 w-full">
              <p className="text-lg font-bold leading-snug">Dr Syed Khaldoon Khurshid</p>
              <p className="text-sm text-blue-100">Founder & Director</p>
              <p className="text-xs text-blue-200/80 pt-1">IDEAL Labs, UET Lahore</p>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col flex-1 min-w-0 min-h-0">
            <DialogHeader className="px-6 sm:px-8 pt-7 pb-5 pr-14 text-left shrink-0 space-y-2 bg-white border-b border-gray-100">
              <DialogTitle className="text-2xl sm:text-3xl font-bold text-gray-800 leading-tight">
                Message from the Founder & Director
              </DialogTitle>
              <p className="text-sm text-gray-500 leading-relaxed pr-2">
                Welcome to IDEAL Labs — advancing research in Intelligence, Data, Engineering, Algorithms & Languages
              </p>
            </DialogHeader>

            {/* Mobile profile strip */}
            <div className="md:hidden bg-[#184282] text-white px-6 py-4 flex items-center gap-4 shrink-0">
              <div className="bg-white p-2 rounded-lg shadow-lg shrink-0">
                <img
                  src="/khaldoon.jpg"
                  alt="Dr. Syed Khaldoon Khurshid"
                  className="w-16 h-20 object-cover rounded-sm"
                />
              </div>
              <div className="min-w-0">
                <p className="text-lg font-bold leading-snug">Dr Syed Khaldoon Khurshid</p>
                <p className="text-sm text-blue-100">Founder & Director</p>
              </div>
            </div>

            <ScrollArea className="flex-1 min-h-0">
              <div className="px-6 sm:px-8 py-6 sm:py-8 space-y-5 text-sm sm:text-[15px] leading-7 text-gray-700 bg-gradient-to-b from-[#E8F4F6] to-white">
                <p>
                  As the Founder and Director of <strong className="font-semibold text-gray-900">IDEAL Labs</strong> (Intelligence, Data, Engineering,
                  Algorithms & Languages), I am pleased to welcome you to a research environment
                  committed to disciplined inquiry, ethical innovation, and long-term academic impact.
                </p>

                <p>
                  IDEAL Labs was established with a clear and inclusive vision: to advance cutting-edge
                  research across <strong className="font-semibold text-gray-900">Artificial Intelligence</strong>, <strong className="font-semibold text-gray-900">Information Retrieval</strong>, <strong className="font-semibold text-gray-900">Generative AI</strong>,
                  <strong className="font-semibold text-gray-900"> Software Engineering</strong>, and <strong className="font-semibold text-gray-900">Languages (Natural Languages)</strong>, with <strong className="font-semibold text-gray-900">Computational Linguistics
                  and Natural Language Processing</strong> forming a central pillar of our work. We recognise
                  language as a foundational element of intelligent systems, human–machine interaction,
                  and knowledge representation, and we actively promote research that bridges linguistic
                  theory with computational models and real-world applications.
                </p>

                <p>
                  Our research philosophy emphasises structured, project-driven inquiry supported by
                  strong methodological foundations. IDEAL Labs serves as a platform where faculty members,
                  graduate students, and collaborators engage in interdisciplinary research that connects
                  advanced computing with societal, industrial, and academic needs. Through focused research
                  clusters, postgraduate mentorship, and international collaboration, we aim to produce work
                  that is both academically rigorous and globally relevant.
                </p>

                <p>
                  Equally important is our commitment to developing future researchers and leaders. IDEAL Labs
                  prioritises graduate education, ethical research practices, and the cultivation of critical
                  thinking skills required to address complex problems in AI, language technologies, and
                  data-driven systems. We view research as a responsibility—one that contributes not only to
                  scholarly literature but also to institutional strength and societal progress.
                </p>

                <p>
                  I invite students, researchers, and partners to engage with <strong className="font-semibold text-gray-900">IDEAL Labs</strong> as a space for
                  sustained academic growth, responsible innovation, and meaningful collaboration. Together,
                  we aspire to advance knowledge, strengthen research cultures, and contribute positively to
                  the global academic community.
                </p>

                <div className="pt-5 pb-2 border-t border-gray-200 mt-2">
                  <p className="font-bold text-gray-900">Dr Syed Khaldoon Khurshid</p>
                  <p className="text-sm text-gray-600 mt-1">Founder & Director, IDEAL Labs</p>
                  <p className="text-sm text-gray-600">Associate Professor, Computer Science</p>
                  <p className="text-sm text-gray-600">University of Engineering and Technology, Lahore</p>
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
