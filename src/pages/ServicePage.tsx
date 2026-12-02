import { useSearchParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Code, Smartphone, Cloud, Shield, Database, Cpu, Search, ChevronRight, Mail, Phone, MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const services = [
  {
    icon: Code,
    slug: "webdevelopment",
    title: "Web Development",
    description: "Secure, high-performance web applications built to scale with your business.",
    fullDescription: "A reliable web platform is the foundation of any modern digital business. We design and develop custom web applications that prioritize performance, security, and scalability. Using proven technologies such as React, Next.js, and Node.js, we deliver responsive and maintainable solutions that perform consistently in real-world environments. From internal systems to customer-facing platforms, our focus is on clean architecture, long-term reliability, and alignment with your business goals.",
    image: "assets/web-development.png",
  },
  {
    icon: Smartphone,
    slug: "mobiledevelopment",
    title: "Mobile App Development",
    description: "Well-engineered mobile applications for iOS and Android that deliver consistent user experiences.",
    fullDescription: "Mobile applications play a critical role in customer engagement and operational efficiency. We develop high-quality mobile apps using native iOS and Android technologies, as well as cross-platform frameworks such as React Native and Flutter. Our development process emphasizes performance, usability, and maintainable codebases—ensuring your application remains stable, scalable, and easy to evolve as your product grows.",
    image: "assets/mobile-development.png",
  },
  {
    icon: Cloud,
    slug: "cloudsolutions",
    title: "Cloud Solutions",
    description: "Reliable cloud infrastructure and migration services designed for scalability and resilience.",
    fullDescription: "Cloud infrastructure enables businesses to operate with greater flexibility and efficiency. We help organizations design, migrate, and manage cloud environments on platforms such as AWS, Azure, and Google Cloud. Our solutions are architected with security, cost optimization, and reliability in mind, ensuring your systems scale smoothly while supporting changing business demands.",
    image: "assets/cloud-solutions.png",
  },
  {
    icon: Shield,
    slug: "cybersecurity",
    title: "Cybersecurity",
    description: "Comprehensive security measures to safeguard systems, data, and user trust.",
    fullDescription: "Protecting digital assets is essential to maintaining operational continuity and customer confidence. We provide cybersecurity services including security assessments, vulnerability testing, penetration testing, and secure system design. Our approach focuses on identifying risks early, strengthening defenses, and implementing best practices to protect your applications and infrastructure against evolving threats.",
    image: "assets/cybersecurity.png",
  },
  {
    icon: Database,
    slug: "dataanalytics",
    title: "Data Analytics & Business Intelligence",
    description: "Structured analytics solutions that turn data into meaningful business insights.",
    fullDescription: "Effective decision-making depends on accurate and well-structured data. We help organizations collect, organize, and analyze data through data pipelines, analytics platforms, and business intelligence dashboards. By transforming raw data into clear insights, we enable teams to track performance, identify trends, and make informed decisions with confidence.",
    image: "assets/data-analytics.png",
  },
  {
    icon: Cpu,
    slug: "aimachinelearning",
    title: "AI & Machine Learning",
    description: "Practical AI solutions designed to improve efficiency and support smarter decisions.",
    fullDescription: "AI and Machine Learning can deliver significant value when applied with clear objectives. We build AI-driven solutions such as predictive models, intelligent automation, natural language processing, and computer vision systems. Our focus is on practical, measurable outcomes—integrating AI seamlessly into existing workflows to enhance efficiency and decision-making without unnecessary complexity.",
    image: "assets/ai-ml.png",
  },
];

const ServicePage = () => {
    const [searchParams] = useSearchParams();
    const [searchQuery, setSearchQuery] = useState("");
    const serviceType = searchParams.get("type") || "webdevelopment";
    const currentService = services.find(s => s.slug === serviceType) || services[0];
    const filteredServices = services.filter(s =>
        s.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const contactInfo = [
        { icon: Mail, label: "Email", value: "hr@devinnovations.co.in", href: "mailto:hr@devinnovations.co.in" },
        { icon: Phone, label: "Phone", value: "+91 79739 77956", href: "tel:+917973977956" },
        { icon: MapPin, label: "Office", value: "356, Sector 48A, Chandigarh, IN 160047" },
        { icon: Clock, label: "Hours", value: "Mon - Fri: 10:00 AM - 7:00 PM" },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />
            <main className="flex-1 pt-[80px]">
                <div className="container mx-auto px-4 lg:px-8 py-8">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm mb-6">
                        <Link to="/" className="text-white hover:text-primary transition-colors">
                            Home
                        </Link>
                        <ChevronRight className="w-4 h-4 text-white" />
                        <Link to="/services?type=webdevelopment" className="text-white hover:text-primary transition-colors">
                            Services
                        </Link>
                        <ChevronRight className="w-4 h-4 text-white" />
                        <span className="text-white font-medium">{currentService.title}</span>
                    </nav>

                    {/* Page Title */}
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8">
                        {currentService.title}
                    </h1>

                    {/* Main Content Grid */}
                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Left Content - Main Content */}
                        <div className="lg:col-span-2">
                            {/* Service Image */}
                            <div className="rounded-2xl overflow-hidden mb-8 bg-gray-300 aspect-video flex items-center justify-center">
                                <div className="w-full h-full flex items-center justify-center">
                                    <img
                                        src={currentService.image}
                                        alt={currentService.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Service Description */}
                            <div className="prose prose-lg max-w-none">
                                <p className="text-white leading-relaxed text-lg">
                                    {currentService.fullDescription}
                                </p>
                            </div>
                        </div>

                        {/* Right Sidebar */}
                        <div className="lg:col-span-1">
                            {/* Search Box */}
                            <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Search</h3>
                                <div className="relative">
                                    <Input
                                        type="text"
                                        placeholder="Enter your keywords ..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pr-10 bg-gray-50 border-gray-200 text-gray-800 placeholder:text-gray-500"
                                    />
                                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                </div>
                            </div>

                            {/* Services List */}
                            <div className="bg-white rounded-2xl p-6 shadow-sm">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Services</h3>
                                <ul className="space-y-3">
                                    {filteredServices.map((service) => (
                                        <li key={service.slug}>
                                            <Link
                                                to={`/services?type=${service.slug}`}
                                                className={`flex items-center gap-2 py-2 transition-colors ${service.slug === serviceType
                                                    ? "text-gray-900 font-semibold"
                                                    : "text-gray-600 hover:text-primary"
                                                    }`}
                                            >
                                                <ChevronRight className={`w-4 h-4 ${service.slug === serviceType ? "text-primary" : "text-gray-400"
                                                    }`} />
                                                {service.title}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Contact Card */}
                            <div className="group relative mt-6 p-8 rounded-2xl bg-card border border-border">
                                <h3 className="text-xl font-bold text-white mb-6">Contact</h3>

                                <div className="space-y-4">
                                    {contactInfo.map((info) => (
                                        <div key={info.label} className="flex gap-4 w-max">
                                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                                            <info.icon className="w-5 h-5 text-primary" />
                                            </div>
                                            <div>
                                            <p className="text-sm text-muted-foreground">{info.label}</p>
                                            {info.href ? (
                                                <a href={info.href} className="font-medium hover:text-primary">
                                                {info.value}
                                                </a>
                                            ) : (
                                                <p className="font-medium">{info.value}</p>
                                            )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
};

export default ServicePage;
