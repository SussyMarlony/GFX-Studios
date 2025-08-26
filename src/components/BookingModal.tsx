'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import * as Dialog from '@radix-ui/react-dialog';
import { Calendar, Clock, User, Building, Mail, Phone, DollarSign, FileText, X, Users, UserCheck } from 'lucide-react';

const bookingSchema = z.object({
  clientType: z.enum(['individual', 'company']),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  companySize: z.enum(['startup', 'small', 'medium', 'large', 'enterprise']).optional(),
  projectType: z.enum(['website', 'app', 'branding', 'marketing', 'ecommerce', 'other']).optional(),
  budgetRange: z.enum(['5k-15k', '15k-30k', '30k-50k', '50k-100k', '100k+']).optional(),
  projectDescription: z.string().min(10, 'Please provide at least 10 characters').optional(),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
});

type BookingForm = z.infer<typeof bookingSchema>;

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedClientType, setSelectedClientType] = useState<'individual' | 'company' | null>(null);
  const [selectedCompanySize, setSelectedCompanySize] = useState<string>('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<BookingForm>({
    resolver: zodResolver(bookingSchema),
  });

  const clientType = watch('clientType');

  const onSubmit = async (data: BookingForm) => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          client_type: data.clientType,
          name: data.name,
          email: data.email,
          phone: data.phone,
          company: data.company,
          company_size: data.companySize,
          project_type: data.projectType,
          budget_range: data.budgetRange,
          project_description: data.projectDescription,
          preferred_date: data.preferredDate,
          preferred_time: data.preferredTime,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        }),
      });

      if (response.ok) {
        setSubmitted(true);
        reset();
        setSelectedClientType(null);
        setSelectedCompanySize('');
      } else {
        throw new Error('Failed to submit booking');
      }
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('There was an error submitting your booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setSelectedClientType(null);
    setSelectedCompanySize('');
    reset();
    onClose();
  };

  const handleClientTypeSelection = (type: 'individual' | 'company') => {
    setSelectedClientType(type);
    setValue('clientType', type);
    setSelectedCompanySize('');
  };

  const handleCompanySizeSelection = (size: string) => {
    setSelectedCompanySize(size);
    setValue('companySize', size as 'small' | 'startup' | 'medium' | 'large' | 'enterprise');
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={handleClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50" />
        <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl z-50 m-4">
          <div className="p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <Dialog.Title className="text-3xl font-bold text-gray-900 mb-2">
                  Book a Free Strategy Call
                </Dialog.Title>
                <p className="text-gray-600">Let&apos;s discuss your project and how we can help</p>
              </div>
              <Dialog.Close asChild>
                <button 
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  title="Close modal"
                  aria-label="Close booking modal"
                >
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </Dialog.Close>
            </div>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Booking Submitted!</h3>
                <p className="text-gray-600 mb-8">
                  Thank you for your interest! We&apos;ll review your information and get back to you within 24 hours to confirm your strategy call.
                </p>
                <button
                  onClick={handleClose}
                  className="bg-[#a060fd] text-white px-8 py-3 rounded-full hover:bg-[#9050ed] transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)}>
                {/* Step 1: Client Type Selection */}
                {!selectedClientType && (
                  <div className="text-center">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-8">Are you an individual or representing a company?</h3>
                    <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                      <button
                        type="button"
                        onClick={() => handleClientTypeSelection('individual')}
                        className="p-8 bg-gray-50 hover:bg-[#a060fd]/10 border-2 border-gray-200 hover:border-[#a060fd] rounded-3xl transition-all duration-300 group"
                      >
                        <div className="w-16 h-16 bg-[#a060fd]/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#a060fd]/30 transition-colors">
                          <User className="w-8 h-8 text-[#a060fd]" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">I&apos;m an Individual</h4>
                        <p className="text-gray-600 text-sm">Personal projects, freelance work, or individual needs</p>
                      </button>
                      
                      <button
                        type="button"
                        onClick={() => handleClientTypeSelection('company')}
                        className="p-8 bg-gray-50 hover:bg-[#a060fd]/10 border-2 border-gray-200 hover:border-[#a060fd] rounded-3xl transition-all duration-300 group"
                      >
                        <div className="w-16 h-16 bg-[#a060fd]/20 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#a060fd]/30 transition-colors">
                          <Building className="w-8 h-8 text-[#a060fd]" />
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-2">I Represent a Company</h4>
                        <p className="text-gray-600 text-sm">Business projects, startup ventures, or corporate needs</p>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Company Size (only for companies) */}
                {selectedClientType === 'company' && !selectedCompanySize && (
                  <div>
                    <div className="flex items-center mb-6">
                      <button
                        type="button"
                        onClick={() => setSelectedClientType(null)}
                        className="text-[#a060fd] hover:text-[#9050ed] text-sm font-medium flex items-center gap-2"
                      >
                        ← Back
                      </button>
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">What type of company are you?</h3>
                    <div className="space-y-4 max-w-2xl mx-auto">
                      {[
                        { id: 'startup', label: 'We are a new Startup', icon: '🚀', description: 'Early-stage company with innovative ideas' },
                        { id: 'small', label: 'We are a Small-Medium Business', icon: '📈', description: 'Established business looking to grow' },
                        { id: 'large', label: 'We are a Large Company', icon: '🏢', description: 'Established enterprise with significant scale' },
                      ].map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleCompanySizeSelection(option.id)}
                          className="w-full p-6 bg-gray-50 hover:bg-[#a060fd]/10 border-2 border-gray-200 hover:border-[#a060fd] rounded-2xl text-left transition-all duration-300"
                        >
                          <div className="flex items-center space-x-4">
                            <span className="text-3xl">{option.icon}</span>
                            <div>
                              <h4 className="font-semibold text-gray-900 text-lg">{option.label}</h4>
                              <p className="text-gray-600 text-sm">{option.description}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 3: Main Form */}
                {(selectedClientType === 'individual' || (selectedClientType === 'company' && selectedCompanySize)) && (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <button
                        type="button"
                        onClick={() => {
                          if (selectedClientType === 'company') {
                            setSelectedCompanySize('');
                          } else {
                            setSelectedClientType(null);
                          }
                        }}
                        className="text-[#a060fd] hover:text-[#9050ed] text-sm font-medium flex items-center gap-2"
                      >
                        ← Back
                      </button>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        {selectedClientType === 'individual' ? (
                          <>
                            <User className="w-4 h-4" />
                            Individual
                          </>
                        ) : (
                          <>
                            <Building className="w-4 h-4" />
                            {selectedCompanySize === 'startup' ? 'Startup' : 
                             selectedCompanySize === 'small' ? 'Small-Medium Business' : 'Large Company'}
                          </>
                        )}
                      </div>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                      {/* Left Side - Date/Time Selection */}
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-6">Select Date & Time</h3>
                        <div className="space-y-4 mb-8">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              <Calendar className="inline w-4 h-4 mr-2" />
                              Preferred Date
                            </label>
                            <input
                              type="date"
                              {...register('preferredDate')}
                              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#a060fd] focus:border-transparent"
                              min={new Date().toISOString().split('T')[0]}
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              <Clock className="inline w-4 h-4 mr-2" />
                              Preferred Time
                            </label>
                            <select
                              {...register('preferredTime')}
                              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#a060fd] focus:border-transparent"
                            >
                              <option value="">Select time</option>
                              <option value="09:00">09:00 AM</option>
                              <option value="10:00">10:00 AM</option>
                              <option value="11:00">11:00 AM</option>
                              <option value="14:00">02:00 PM</option>
                              <option value="15:00">03:00 PM</option>
                              <option value="16:00">04:00 PM</option>
                            </select>
                          </div>
                        </div>
                      </div>

                      {/* Right Side - Contact Information */}
                      <div className="space-y-6">
                        <h3 className="text-xl font-semibold text-gray-900">Contact Information</h3>
                        
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              <User className="inline w-4 h-4 mr-2" />
                              Full Name *
                            </label>
                            <input
                              type="text"
                              {...register('name')}
                              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#a060fd] focus:border-transparent"
                              placeholder="Your full name"
                            />
                            {errors.name && (
                              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                            )}
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              <Mail className="inline w-4 h-4 mr-2" />
                              Email *
                            </label>
                            <input
                              type="email"
                              {...register('email')}
                              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#a060fd] focus:border-transparent"
                              placeholder="your@email.com"
                            />
                            {errors.email && (
                              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              <Phone className="inline w-4 h-4 mr-2" />
                              Phone
                            </label>
                            <input
                              type="tel"
                              {...register('phone')}
                              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#a060fd] focus:border-transparent"
                              placeholder="+63 906 061 0563"
                            />
                          </div>
                          {selectedClientType === 'company' && (
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                <Building className="inline w-4 h-4 mr-2" />
                                Company Name
                              </label>
                              <input
                                type="text"
                                {...register('company')}
                                className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#a060fd] focus:border-transparent"
                                placeholder="Your company name"
                              />
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Project Type
                            </label>
                            <select
                              {...register('projectType')}
                              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#a060fd] focus:border-transparent"
                            >
                              <option value="">Select project type</option>
                              <option value="website">Website</option>
                              <option value="app">Mobile App</option>
                              <option value="branding">Branding</option>
                              <option value="marketing">Marketing</option>
                              <option value="ecommerce">E-commerce</option>
                              <option value="other">Other</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              <DollarSign className="inline w-4 h-4 mr-2" />
                              Budget Range
                            </label>
                            <select
                              {...register('budgetRange')}
                              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#a060fd] focus:border-transparent"
                            >
                              <option value="">Select budget</option>
                              <option value="5k-15k">₱5k - ₱15k</option>
                              <option value="15k-30k">₱15k - ₱30k</option>
                              <option value="30k-50k">₱30k - ₱50k</option>
                              <option value="50k-100k">₱50k - ₱100k</option>
                              <option value="100k+">₱100k+</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <FileText className="inline w-4 h-4 mr-2" />
                            Project Description
                          </label>
                          <textarea
                            {...register('projectDescription')}
                            rows={4}
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#a060fd] focus:border-transparent resize-none"
                            placeholder="Tell us about your project..."
                          />
                          {errors.projectDescription && (
                            <p className="text-red-500 text-sm mt-1">{errors.projectDescription.message}</p>
                          )}
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-[#a060fd] text-white py-4 rounded-full font-semibold hover:bg-[#9050ed] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? 'Submitting...' : 'Book Free Strategy Call'}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}