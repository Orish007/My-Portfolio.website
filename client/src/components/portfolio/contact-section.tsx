import { useState } from 'react';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useMutation } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { SiLinkedin, SiGithub, SiInstagram, SiX } from 'react-icons/si';
import { contactFormSchema } from '@shared/schema';
import type { ContactForm } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';

const contactInfo = [
  {
    icon: Mail,
    title: 'Personal Email',
    content: 'ujaifk491@gmail.com',
    href: 'mailto:ujaifk491@gmail.com',
  },
  {
    icon: Mail,
    title: 'Business Email',
    content: '0112CS221090@gmail.com',
    href: 'mailto:0112CS221090@gmail.com',
  },
  {
    icon: MapPin,
    title: 'Location',
    content: 'India',
  },
];

const socialLinks = [
  { href: 'https://linkedin.com/in/orishkhan007/', icon: SiLinkedin, label: 'LinkedIn', color: 'bg-blue-600 hover:bg-blue-700' },
  { href: 'https://github.com/Orish007', icon: SiGithub, label: 'GitHub', color: 'bg-gray-800 hover:bg-gray-900' },
  { href: 'https://instagram.com/orishkhan007', icon: SiInstagram, label: 'Instagram', color: 'bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' },
  { href: 'https://leetcode.com/u/OrishKhan007/', icon: SiX, label: 'LeetCode', color: 'bg-orange-500 hover:bg-orange-600' },
];

export function ContactSection() {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.3 });
  const { toast } = useToast();

  const form = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: ContactForm) => {
      return apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      toast({
        title: 'Message Sent!',
        description: 'Thank you for your message. I\'ll get back to you soon.',
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
      console.error('Contact form error:', error);
    },
  });

  const onSubmit = (data: ContactForm) => {
    mutation.mutate(data);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 bg-gray-50 dark:bg-charcoal"
      data-testid="contact-section"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white" data-testid="contact-title">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto" data-testid="contact-subtitle">
            Ready to work together? I'd love to hear about your project
          </p>
        </div>

        <div
          className={`max-w-4xl mx-auto transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6" data-testid="contact-connect-title">
                  Let's Connect
                </h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8" data-testid="contact-description">
                  I'm always interested in new opportunities and collaborations. 
                  Whether you have a project in mind or just want to chat about technology, 
                  feel free to reach out.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const IconComponent = info.icon;
                  return (
                    <div key={info.title} className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-slate-gray dark:bg-medium-gray rounded-lg flex items-center justify-center text-white">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white" data-testid={`contact-info-${info.title.toLowerCase()}-title`}>
                          {info.title}
                        </h4>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-gray-600 dark:text-gray-400 hover:text-slate-gray dark:hover:text-medium-gray transition-colors"
                            data-testid={`contact-info-${info.title.toLowerCase()}-link`}
                          >
                            {info.content}
                          </a>
                        ) : (
                          <p className="text-gray-600 dark:text-gray-400" data-testid={`contact-info-${info.title.toLowerCase()}-text`}>
                            {info.content}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="pt-8">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4" data-testid="follow-title">
                  Follow Me
                </h4>
                <div className="flex space-x-4">
                  {socialLinks.map((link) => {
                    const IconComponent = link.icon;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-12 h-12 ${link.color} rounded-lg flex items-center justify-center text-white transition-all`}
                        aria-label={link.label}
                        data-testid={`social-${link.label.toLowerCase()}`}
                      >
                        <IconComponent className="w-5 h-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="contact-form">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter your name"
                            {...field}
                            className="border-2 border-gray-300 dark:border-gray-600 focus:border-slate-gray dark:focus:border-medium-gray"
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="Enter your email"
                            {...field}
                            className="border-2 border-gray-300 dark:border-gray-600 focus:border-slate-gray dark:focus:border-medium-gray"
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter subject"
                            {...field}
                            className="border-2 border-gray-300 dark:border-gray-600 focus:border-slate-gray dark:focus:border-medium-gray"
                            data-testid="input-subject"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Enter your message"
                            rows={6}
                            {...field}
                            className="border-2 border-gray-300 dark:border-gray-600 focus:border-slate-gray dark:focus:border-medium-gray resize-none"
                            data-testid="textarea-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    disabled={mutation.isPending}
                    className="w-full bg-slate-gray dark:bg-medium-gray text-white py-3 font-semibold hover:bg-gray-700 dark:hover:bg-gray-500 transition-colors transform hover:scale-105 duration-200"
                    data-testid="button-submit"
                  >
                    {mutation.isPending ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message
                        <Send className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
