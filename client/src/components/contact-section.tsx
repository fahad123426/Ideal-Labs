import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  MapPin,
  Mail,
  Phone,
  Linkedin,
  Twitter,
  Facebook,
  Youtube,
} from "lucide-react";
import type { InsertContactSubmission } from "@shared/schema";
import emailjs from "@emailjs/browser";
emailjs.init("iTuby_fcWqbm-Cq2D");

export function ContactSection() {
  const { ref: titleRef, isIntersecting: titleVisible } =
    useIntersectionObserver();
  const { ref: contentRef, isIntersecting: contentVisible } =
    useIntersectionObserver();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContactSubmission) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description:
          "Thank you for your message. We will get back to you soon.",
      });
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description:
          error.message || "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await emailjs.send("service_joipu14", "template_5txf3oz", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      toast({
        title: "Message Sent!",
        description:
          "Thank you for your message. We will get back to you soon.",
      });

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      description: "Computer Science Department, UET Lahore, Pakistan",
    },
    {
      icon: Mail,
      title: "Email",
      description: "ideal.labs.k@gmail.com",
    },
    {
      icon: Phone,
      title: "Phone",
      description: "+92 321 4306652",
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/company/ideallabs/posts",
    },
    { icon: Twitter, href: "#" },
    { icon: Facebook, href: "#" },
    { icon: Youtube, href: "https://www.youtube.com/@IDEALLabs-k9f" },
  ];

  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={contentRef}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div
            className={`transition-all duration-1000 ${
              contentVisible
                ? "opacity-100 -translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <h2
              className="text-4xl lg:text-5xl font-bold mb-6"
              data-testid="contact-title"
            >
              Get In Touch
            </h2>
            <p
              className="text-xl text-gray-300 mb-8"
              data-testid="contact-subtitle"
            >
              Ready to collaborate with IDEAL Labs? Reach out to us for research
              partnerships, student opportunities, or industry collaborations.
            </p>

            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={info.title}
                    className="flex items-center space-x-4"
                    data-testid={`contact-info-${info.title.toLowerCase()}`}
                  >
                    <div className="w-12 h-12 bg-uet-gold rounded-full flex items-center justify-center">
                      <Icon className="text-[var(--uet-navy)] w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold">{info.title}</h4>
                      <p className="text-gray-300">{info.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex space-x-6 mt-8">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={index}
                    href={link.href}
                    className="w-12 h-12 bg-[var(--uet-teal)] rounded-full flex items-center justify-center hover:bg-[var(--uet-teal-dark)] transition-colors"
                    data-testid={`social-link-${index}`}
                  >
                    <Icon className="text-white w-6 h-6" />
                  </a>
                );
              })}
            </div>
          </div>

          <Card
            className={`bg-white rounded-2xl transition-all duration-1000 delay-200 ${
              contentVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
          >
            <CardContent className="p-8">
              <h3
                className="text-2xl font-bold uet-navy mb-6"
                data-testid="contact-form-title"
              >
                Send us a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name
                    </label>
                    <Input
                      type="text"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                      required
                      data-testid="input-first-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                      required
                      data-testid="input-last-name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="john.doe@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                    data-testid="input-email"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <Select
                    value={formData.subject}
                    onValueChange={(value) =>
                      handleInputChange("subject", value)
                    }
                  >
                    <SelectTrigger data-testid="select-subject">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="research-collaboration">
                        Research Collaboration
                      </SelectItem>
                      <SelectItem value="student-inquiry">
                        Student Inquiry
                      </SelectItem>
                      <SelectItem value="industry-partnership">
                        Industry Partnership
                      </SelectItem>
                      <SelectItem value="general-information">
                        General Information
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <Textarea
                    rows={4}
                    placeholder="Tell us about your project or inquiry..."
                    value={formData.message}
                    onChange={(e) =>
                      handleInputChange("message", e.target.value)
                    }
                    required
                    data-testid="textarea-message"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[var(--uet-navy)] text-white hover:bg-[var(--uet-navy-dark)] py-3 font-semibold"
                  disabled={contactMutation.isPending}
                  data-testid="button-send-message"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
