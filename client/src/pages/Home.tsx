import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Star, ShieldCheck, HeartPulse, Footprints } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32 lg:pt-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6">
                Step into <span className="text-primary">Comfort</span> and <span className="text-primary">Care</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
                Expert orthotic solutions and custom footwear modifications designed to improve your mobility and quality of life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/booking">
                  <Button size="lg" className="text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                    Book an Appointment
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full border-2">
                    Our Services
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Comprehensive Foot Care</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We combine clinical expertise with modern technology to deliver the best results for your feet.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Custom Orthotics", 
                desc: "Precision-crafted inserts designed specifically for your unique foot structure.",
                icon: ShieldCheck
              },
              { 
                title: "Footwear Modification", 
                desc: "Expert adjustments to your existing shoes for better fit, comfort, and function.",
                icon: Star
              },
              { 
                title: "Gait Analysis", 
                desc: "Advanced assessment of your walking pattern to identify and correct issues.",
                icon: HeartPulse
              }
            ].map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-8">
                    <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                      <service.icon className="h-7 w-7 text-primary group-hover:text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">{service.desc}</p>
                    <Link href="/services" className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all">
                      Learn more <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust/About Snippet */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              {/* Unsplash image: Doctor consulting patient */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                {/* clinical consultation doctor patient */}
                <img 
                  src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?q=80&w=1000&auto=format&fit=crop" 
                  alt="Specialist consultation" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose OrthoCare?</h2>
              <div className="space-y-6">
                {[
                  "Over 20 years of clinical experience",
                  "State-of-the-art 3D scanning technology",
                  "On-site manufacturing lab",
                  "Personalized treatment plans"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    </div>
                    <span className="text-lg font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link href="/about">
                  <Button size="lg" variant="outline" className="border-2 rounded-full px-8">
                    More About Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <Link href="/" className="flex items-center gap-2 font-display font-bold text-2xl text-white mb-4">
                <Footprints className="h-8 w-8 text-primary" />
                <span>OrthoCare</span>
              </Link>
              <p className="max-w-xs text-slate-400">
                Restoring mobility and comfort through expert orthotic care and custom footwear solutions.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/services">Custom Orthotics</Link></li>
                <li><Link href="/services">Footwear Modification</Link></li>
                <li><Link href="/services">Pedorthic Assessment</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/contact">Contact</Link></li>
                <li><Link href="/privacy">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
            © {new Date().getFullYear()} OrthoCare Clinic. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
