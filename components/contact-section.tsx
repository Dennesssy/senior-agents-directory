
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle, 
  User, 
  MessageCircle,
  Building,
  Users
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card } from "./ui/card";
import { toast } from "sonner";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    userType: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      content: "+1 (800) 555-LUXURY",
      subContent: "Mon-Fri 8AM-8PM EST",
      action: () => window.open("tel:+18005558987", "_self")
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "hello@senioragentsdirectory.com",
      subContent: "We respond within 24 hours",
      action: () => window.open("mailto:hello@senioragentsdirectory.com", "_self")
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "123 Luxury Plaza, Suite 500",
      subContent: "Miami, FL 33131",
      action: () => window.open("https://maps.google.com/?q=Miami,FL", "_blank")
    }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData?.name?.trim() || !formData?.email?.trim() || !formData?.message?.trim() || !formData?.userType) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!formData?.email?.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success("Thank you! Your message has been sent successfully.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          userType: "",
          subject: "",
          message: ""
        });
      } else {
        toast.error("Sorry, there was an error sending your message. Please try again.");
      }
    } catch (error) {
      toast.error("Sorry, there was an error sending your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-24 bg-luxury-charcoal relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 80%, hsl(var(--luxury-gold) / 0.05) 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, hsl(var(--luxury-gold) / 0.03) 0%, transparent 50%)`
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Get In <span className="text-luxury-gold">Touch</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Ready to find your dream luxury senior living property or grow your real estate business? 
            We're here to help every step of the way.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="luxury-card p-8">
              <h3 className="text-2xl font-bold text-white mb-6">
                Send us a message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-gold w-5 h-5" />
                    <Input
                      placeholder="Full Name *"
                      value={formData?.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className="pl-10 bg-white/5 border-luxury-gold/30 text-white placeholder:text-gray-400 focus:border-luxury-gold"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-gold w-5 h-5" />
                    <Input
                      type="email"
                      placeholder="Email Address *"
                      value={formData?.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="pl-10 bg-white/5 border-luxury-gold/30 text-white placeholder:text-gray-400 focus:border-luxury-gold"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-gold w-5 h-5" />
                    <Input
                      type="tel"
                      placeholder="Phone Number"
                      value={formData?.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      className="pl-10 bg-white/5 border-luxury-gold/30 text-white placeholder:text-gray-400 focus:border-luxury-gold"
                    />
                  </div>

                  <Select value={formData?.userType} onValueChange={(value) => handleInputChange("userType", value)}>
                    <SelectTrigger className="bg-white/5 border-luxury-gold/30 text-white">
                      <SelectValue placeholder="I am a... *" />
                    </SelectTrigger>
                    <SelectContent className="bg-luxury-charcoal border-luxury-gold/30">
                      <SelectItem value="senior" className="text-white hover:bg-luxury-gold/20">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          Senior looking for a home
                        </div>
                      </SelectItem>
                      <SelectItem value="agent" className="text-white hover:bg-luxury-gold/20">
                        <div className="flex items-center gap-2">
                          <Building className="w-4 h-4" />
                          Real estate agent
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="relative">
                  <MessageCircle className="absolute left-3 top-4 text-luxury-gold w-5 h-5" />
                  <Input
                    placeholder="Subject"
                    value={formData?.subject}
                    onChange={(e) => handleInputChange("subject", e.target.value)}
                    className="pl-10 bg-white/5 border-luxury-gold/30 text-white placeholder:text-gray-400 focus:border-luxury-gold"
                  />
                </div>

                <div className="relative">
                  <MessageCircle className="absolute left-3 top-4 text-luxury-gold w-5 h-5" />
                  <Textarea
                    placeholder="Tell us about your needs... *"
                    rows={5}
                    value={formData?.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    className="pl-10 bg-white/5 border-luxury-gold/30 text-white placeholder:text-gray-400 focus:border-luxury-gold resize-vertical"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-luxury-primary text-lg py-3"
                >
                  {isSubmitting ? (
                    <div className="loading-spinner w-5 h-5 mr-2" />
                  ) : (
                    <Send className="w-5 h-5 mr-2" />
                  )}
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>

                <p className="text-sm text-gray-400 text-center">
                  We respect your privacy and will never share your information.
                </p>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-4">
                Connect with our team
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Our luxury living specialists are ready to help you find the perfect 
                senior community or grow your real estate business. Get in touch today 
                for personalized assistance.
              </p>
            </div>

            {contactInfo?.map((info, index) => {
              const Icon = info?.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card 
                    className="luxury-card p-6 hover:shadow-xl transition-all duration-300 group hover:border-luxury-gold/30 cursor-pointer"
                    onClick={info?.action}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-luxury-gold/20 rounded-xl flex items-center justify-center group-hover:bg-luxury-gold/30 transition-colors">
                        <Icon className="w-6 h-6 text-luxury-gold" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-1 group-hover:text-luxury-gold transition-colors">
                          {info?.title || 'Contact Method'}
                        </h4>
                        <p className="text-luxury-gold font-medium mb-1">
                          {info?.content || 'Contact Info'}
                        </p>
                        <p className="text-gray-400 text-sm">
                          {info?.subContent || 'Additional Info'}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="luxury-card p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-luxury-gold/20 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-luxury-gold" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">
                      What happens next?
                    </h4>
                    <ul className="text-gray-300 text-sm space-y-1">
                      <li>• We'll respond within 24 hours</li>
                      <li>• Schedule a personalized consultation</li>
                      <li>• Get matched with the perfect properties or opportunities</li>
                      <li>• Receive ongoing support throughout your journey</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
