
'use client';

import { useState, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { 
  Camera, Upload, Download, Sparkles, Zap, 
  Image as ImageIcon, Settings, CheckCircle, 
  CreditCard, Star, Clock, Home, Users,
  Phone, Mail, MapPin, Plus, X
} from 'lucide-react';
import { toast } from 'sonner';
import Image from 'next/image';

interface UploadedImage {
  id: string;
  file: File;
  preview: string;
  processed?: string;
  options: {
    cameraType: string;
    lighting: string;
    enhancement: string;
  };
}

interface PropertyData {
  id: string;
  propertyAddress: string;
  propertyType: string;
  bedrooms: string;
  bathrooms: string;
  squareFootage: string;
  listingPrice: string;
  propertyFeatures: string[];
}

interface UserFormData {
  // Agent data fields
  fullName: string;
  email: string;
  phone: string;
  company: string;
  license: string;
  experience: string;
  specialties: string[];
  
  // Property data fields (up to 5 properties)
  properties: PropertyData[];
}

export default function StagingStudioPage() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [processingIndex, setProcessingIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showDownload, setShowDownload] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState(false);
  const [subscription, setSubscription] = useState<'free' | 'basic' | 'pro' | 'unlimited'>('free');
  const [usedTrials, setUsedTrials] = useState(0);
  const [showPricing, setShowPricing] = useState(false);
  const [formData, setFormData] = useState<UserFormData>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    license: '',
    experience: '',
    specialties: [],
    properties: [{
      id: 'prop_1',
      propertyAddress: '',
      propertyType: '',
      bedrooms: '',
      bathrooms: '',
      squareFootage: '',
      listingPrice: '',
      propertyFeatures: []
    }]
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const cameraTypes = ['DSLR', 'Interior', 'Exterior'];
  const lightingOptions = ['Bright', 'Cooler', 'Warmer', 'Greyscale'];
  const enhancementOptions = ['Add Furniture', 'Clean House', 'Clean Carpet', 'Restyle Kitchen'];

  const pricingPlans = [
    {
      name: 'Free Trial',
      price: '$0',
      images: '5 free images',
      features: ['Basic processing', 'Standard quality', 'Watermarked images'],
      current: subscription === 'free'
    },
    {
      name: 'Basic',
      price: '$20/month',
      images: '50 images/month',
      features: ['Advanced processing', 'High quality', 'Premium filters', 'Priority support'],
      current: subscription === 'basic'
    },
    {
      name: 'Professional',
      price: '$50/month', 
      images: '100 images/month',
      features: ['All Basic features', 'Bulk processing', 'Custom watermarks', 'API access'],
      current: subscription === 'pro'
    },
    {
      name: 'Unlimited',
      price: '$100/month',
      images: 'Unlimited images',
      features: ['All Pro features', 'White-label solution', '24/7 support', 'Custom integrations'],
      current: subscription === 'unlimited'
    }
  ];

  const handleFileSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    const newImages: UploadedImage[] = [];
    for (let i = 0; i < Math.min(files.length, 5 - images.length); i++) {
      const file = files[i];
      if (file.type.startsWith('image/')) {
        const id = `img_${Date.now()}_${i}`;
        const preview = URL.createObjectURL(file);
        
        newImages.push({
          id,
          file,
          preview,
          options: {
            cameraType: '',
            lighting: '',
            enhancement: ''
          }
        });
      }
    }
    
    setImages(prev => [...prev, ...newImages]);
    if (event.target) {
      event.target.value = '';
    }
  }, [images.length]);

  const handleOptionChange = (imageId: string, option: keyof UploadedImage['options'], value: string) => {
    setImages(prev => 
      prev.map(img => 
        img.id === imageId 
          ? { ...img, options: { ...img.options, [option]: value } }
          : img
      )
    );
  };

  const removeImage = (imageId: string) => {
    setImages(prev => {
      const newImages = prev.filter(img => img.id !== imageId);
      if (selectedImageIndex >= newImages.length && newImages.length > 0) {
        setSelectedImageIndex(newImages.length - 1);
      }
      return newImages;
    });
  };

  const addProperty = () => {
    if (formData.properties.length >= 5) return;
    
    const newProperty: PropertyData = {
      id: `prop_${Date.now()}`,
      propertyAddress: '',
      propertyType: '',
      bedrooms: '',
      bathrooms: '',
      squareFootage: '',
      listingPrice: '',
      propertyFeatures: []
    };
    
    setFormData(prev => ({
      ...prev,
      properties: [...prev.properties, newProperty]
    }));
  };

  const removeProperty = (propertyId: string) => {
    if (formData.properties.length <= 1) return;
    
    setFormData(prev => ({
      ...prev,
      properties: prev.properties.filter(prop => prop.id !== propertyId)
    }));
  };

  const updateProperty = (propertyId: string, field: keyof PropertyData, value: string | string[]) => {
    setFormData(prev => ({
      ...prev,
      properties: prev.properties.map(prop =>
        prop.id === propertyId ? { ...prop, [field]: value } : prop
      )
    }));
  };

  const canStartProcessing = () => {
    return images.length > 0 && images.every(img => 
      img.options.cameraType && 
      img.options.lighting && 
      img.options.enhancement
    );
  };

  const allImagesProcessed = () => {
    return images.length > 0 && images.every(img => img.processed);
  };

  const simulateImageProcessing = async (imageData: UploadedImage): Promise<string> => {
    // Simulate API call to image processing service
    await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 2000));
    
    // In a real implementation, this would call the actual image processing API
    // For now, we'll return the original image as "processed"
    return imageData.preview;
  };

  const addWatermark = async (imageUrl: string): Promise<string> => {
    // Create canvas to add watermark
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new window.Image();
    
    return new Promise((resolve) => {
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Draw original image
        ctx?.drawImage(img, 0, 0);
        
        if (ctx) {
          // Add watermark
          ctx.font = '24px Arial';
          ctx.fillStyle = 'rgba(218, 165, 32, 0.7)'; // luxury gold with transparency
          ctx.textAlign = 'right';
          ctx.fillText('SeniorAgentsDirectory', img.width - 20, img.height - 20);
        }
        
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      
      img.src = imageUrl;
    });
  };

  const startProcessing = async () => {
    if (usedTrials >= 5 && subscription === 'free') {
      setShowPricing(true);
      return;
    }

    setIsProcessing(true);
    setProgress(0);
    
    for (let i = 0; i < images.length; i++) {
      setProcessingIndex(i);
      
      try {
        // Simulate processing
        const processedUrl = await simulateImageProcessing(images[i]);
        
        // Add watermark
        const watermarkedUrl = await addWatermark(processedUrl);
        
        // Update image with processed version
        setImages(prev => 
          prev.map((img, index) => 
            index === i ? { ...img, processed: watermarkedUrl } : img
          )
        );
        
        setProgress(((i + 1) / images.length) * 100);
        
      } catch (error) {
        toast.error(`Failed to process image ${i + 1}`);
      }
    }

    // Update trial usage for free users
    if (subscription === 'free') {
      setUsedTrials(prev => prev + images.length);
    }
    
    setIsProcessing(false);
    setShowDownload(true);
    toast.success('All images processed successfully!');
  };

  const downloadAsZip = async () => {
    // In a real implementation, this would create a proper zip file
    setShowSignupForm(true);
    toast.success('Please complete your profile to download images.');
  };

  const handleSubmitForm = async () => {
    if (!formData.fullName || !formData.email) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Simulate form submission and account creation
    toast.success('Account created! Download starting...');
    
    // Auto download and return to home
    setTimeout(() => {
      toast.success('Images downloaded! Returning to home...');
      setTimeout(() => {
        window.location.href = '/';
      }, 1000);
    }, 2000);
  };

  // Panel 1: Upload Area
  const renderUploadPanel = () => (
    <Card className="luxury-card h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Upload className="w-5 h-5" />
          Upload Images ({images.length}/5)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div 
          className="border-2 border-dashed border-luxury-gold/30 rounded-lg p-8 text-center cursor-pointer hover:border-luxury-gold/50 transition-colors"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="w-12 h-12 text-luxury-gold mx-auto mb-4" />
          <p className="text-white font-medium mb-2">Upload Images</p>
          <p className="text-gray-400 text-sm">
            Drop files or click to browse
          </p>
          <p className="text-gray-500 text-xs mt-2">
            {5 - images.length} slots remaining
          </p>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />

        {/* Uploaded images list */}
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {images.map((image, index) => (
            <div key={image.id} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer ${
              selectedImageIndex === index 
                ? 'border-luxury-gold bg-luxury-gold/10' 
                : 'border-luxury-gold/30 hover:border-luxury-gold/50'
            }`} onClick={() => setSelectedImageIndex(index)}>
              <div className="relative w-16 h-16">
                <Image
                  src={image.preview}
                  alt={`Upload ${index + 1}`}
                  fill
                  className="object-cover rounded"
                />
                {image.processed && (
                  <div className="absolute -top-1 -right-1">
                    <CheckCircle className="w-4 h-4 text-green-500 bg-luxury-dark rounded-full" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <p className="text-white text-sm font-medium">{image.file.name}</p>
                <p className="text-gray-400 text-xs">
                  {(image.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
                {image.options.cameraType && (
                  <div className="flex gap-1 mt-1">
                    <Badge className="text-xs bg-luxury-gold/20 text-luxury-gold">
                      {image.options.cameraType}
                    </Badge>
                    <Badge className="text-xs bg-luxury-gold/20 text-luxury-gold">
                      {image.options.lighting}
                    </Badge>
                  </div>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-red-400 hover:text-red-300"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(image.id);
                }}
              >
                ×
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  // Panel 2: Preview/Options with Carousel
  const renderPreviewPanel = () => (
    <Card className="luxury-card h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <Settings className="w-5 h-5" />
          Preview & Configure
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {images.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-400">
            <div className="text-center">
              <ImageIcon className="w-16 h-16 mx-auto mb-4" />
              <p>Upload images to configure options</p>
            </div>
          </div>
        ) : (
          <>
            {/* Main Preview */}
            <div className="relative aspect-video bg-luxury-charcoal/50 rounded-lg overflow-hidden">
              <Image
                src={images[selectedImageIndex]?.preview || ''}
                alt={`Preview ${selectedImageIndex + 1}`}
                fill
                className="object-cover"
              />
              {isProcessing && processingIndex === selectedImageIndex && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-12 h-12 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                    <p className="text-sm">Processing...</p>
                  </div>
                </div>
              )}
            </div>

            {/* Image Navigation */}
            {images.length > 1 && (
              <div className="flex gap-2 justify-center">
                {images.map((_, index) => (
                  <Button
                    key={index}
                    variant={selectedImageIndex === index ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedImageIndex(index)}
                    className={selectedImageIndex === index 
                      ? "bg-luxury-gold text-luxury-dark" 
                      : "border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10"}
                  >
                    {index + 1}
                  </Button>
                ))}
              </div>
            )}

            {/* Options for Selected Image */}
            {images[selectedImageIndex] && (
              <div className="space-y-4">
                <h3 className="text-white font-medium">
                  Configure Image {selectedImageIndex + 1}: {images[selectedImageIndex].file.name}
                </h3>
                
                <div className="grid grid-cols-1 gap-4">
                  {/* Camera Type */}
                  <div>
                    <Label className="text-white mb-2 block">Camera Type</Label>
                    <Select 
                      value={images[selectedImageIndex].options.cameraType} 
                      onValueChange={(value) => handleOptionChange(images[selectedImageIndex].id, 'cameraType', value)}
                    >
                      <SelectTrigger className="bg-white/10 border-luxury-gold/30 text-white">
                        <SelectValue placeholder="Select camera type" />
                      </SelectTrigger>
                      <SelectContent className="bg-luxury-charcoal border-luxury-gold/30">
                        {cameraTypes.map(type => (
                          <SelectItem key={type} value={type} className="text-white hover:bg-luxury-gold/20">
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Lighting */}
                  <div>
                    <Label className="text-white mb-2 block">Lighting</Label>
                    <Select 
                      value={images[selectedImageIndex].options.lighting} 
                      onValueChange={(value) => handleOptionChange(images[selectedImageIndex].id, 'lighting', value)}
                    >
                      <SelectTrigger className="bg-white/10 border-luxury-gold/30 text-white">
                        <SelectValue placeholder="Select lighting" />
                      </SelectTrigger>
                      <SelectContent className="bg-luxury-charcoal border-luxury-gold/30">
                        {lightingOptions.map(option => (
                          <SelectItem key={option} value={option} className="text-white hover:bg-luxury-gold/20">
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Enhancement */}
                  <div>
                    <Label className="text-white mb-2 block">Enhancement</Label>
                    <Select 
                      value={images[selectedImageIndex].options.enhancement} 
                      onValueChange={(value) => handleOptionChange(images[selectedImageIndex].id, 'enhancement', value)}
                    >
                      <SelectTrigger className="bg-white/10 border-luxury-gold/30 text-white">
                        <SelectValue placeholder="Select enhancement" />
                      </SelectTrigger>
                      <SelectContent className="bg-luxury-charcoal border-luxury-gold/30">
                        {enhancementOptions.map(option => (
                          <SelectItem key={option} value={option} className="text-white hover:bg-luxury-gold/20">
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Process Button */}
                <div className="pt-4 border-t border-luxury-gold/20">
                  {subscription === 'free' && (
                    <p className="text-gray-300 text-sm mb-3">
                      Free trials remaining: <span className="text-luxury-gold font-bold">{5 - usedTrials}</span>
                    </p>
                  )}
                  
                  <Button
                    onClick={startProcessing}
                    disabled={!canStartProcessing() || isProcessing}
                    className="btn-luxury-primary w-full"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Processing... ({processingIndex + 1}/{images.length})
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 mr-2" />
                        Start Processing ({images.length} images)
                      </>
                    )}
                  </Button>

                  {subscription === 'free' && usedTrials >= 5 && (
                    <Button
                      onClick={() => setShowPricing(true)}
                      className="btn-luxury-secondary w-full mt-2"
                    >
                      <CreditCard className="w-4 h-4 mr-2" />
                      View Subscription Plans
                    </Button>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );

  // Panel 3: Finished Photos
  const renderFinishedPanel = () => (
    <Card className="luxury-card h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-white">
          <CheckCircle className="w-5 h-5" />
          Finished Photos ({images.filter(img => img.processed).length}/{images.length})
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {images.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-400">
            <div className="text-center">
              <ImageIcon className="w-16 h-16 mx-auto mb-4" />
              <p>Processed images will appear here</p>
            </div>
          </div>
        ) : (
          <>
            {/* Processing Progress */}
            {isProcessing && (
              <div className="space-y-3">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-luxury-charcoal/50">
                  <Zap className="w-8 h-8 text-luxury-gold animate-pulse" />
                  <div className="flex-1">
                    <p className="text-white font-medium">
                      Processing Image {processingIndex + 1} of {images.length}
                    </p>
                    <p className="text-gray-400 text-sm">
                      Applying {images[processingIndex]?.options.enhancement} enhancement...
                    </p>
                  </div>
                </div>
                <Progress value={progress} className="h-3" />
                <p className="text-center text-gray-300 text-sm">
                  {Math.round(progress)}% Complete
                </p>
              </div>
            )}

            {/* Processed Images Grid */}
            <div className="grid grid-cols-1 gap-4 max-h-96 overflow-y-auto">
              {images.map((image, index) => (
                <div key={image.id} className="relative">
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <Image
                      src={image.processed || image.preview}
                      alt={`Result ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                    
                    {/* Processing overlay */}
                    {isProcessing && index === processingIndex && !image.processed && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <div className="w-8 h-8 border-4 border-luxury-gold border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                    
                    {/* Status badge */}
                    <div className="absolute top-2 right-2">
                      {image.processed ? (
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Done
                        </Badge>
                      ) : (
                        <Badge className="bg-gray-500/20 text-gray-400 border-gray-500/30">
                          <Clock className="w-3 h-3 mr-1" />
                          Pending
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  {/* Image info */}
                  <div className="mt-2">
                    <p className="text-white text-sm font-medium">{image.file.name}</p>
                    <div className="flex gap-1 mt-1">
                      {image.options.cameraType && (
                        <>
                          <Badge className="text-xs bg-luxury-gold/20 text-luxury-gold">
                            {image.options.cameraType}
                          </Badge>
                          <Badge className="text-xs bg-luxury-gold/20 text-luxury-gold">
                            {image.options.enhancement}
                          </Badge>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Button */}
            {showDownload && allImagesProcessed() && (
              <div className="pt-4 border-t border-luxury-gold/20">
                <Button
                  onClick={downloadAsZip}
                  className="btn-luxury-primary w-full"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download All Images ({images.length})
                </Button>
                <p className="text-center text-gray-400 text-xs mt-2">
                  Images will be saved to your account
                </p>
              </div>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );

  // Signup Form with Multiple Properties
  const renderSignupForm = () => (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="luxury-card max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <CardTitle className="text-center text-white text-3xl">
            Complete Your Profile
          </CardTitle>
          <p className="text-center text-gray-300">
            Create your account to save processed images and access future enhancements
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Agent Information */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Users className="w-5 h-5" />
                  Agent Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label className="text-white">Full Name *</Label>
                  <Input
                    value={formData.fullName}
                    onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                    className="bg-white/10 border-luxury-gold/30 text-white"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <Label className="text-white">Email *</Label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="bg-white/10 border-luxury-gold/30 text-white"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <Label className="text-white">Phone</Label>
                  <Input
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="bg-white/10 border-luxury-gold/30 text-white"
                    placeholder="(555) 123-4567"
                  />
                </div>
                <div>
                  <Label className="text-white">Company</Label>
                  <Input
                    value={formData.company}
                    onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                    className="bg-white/10 border-luxury-gold/30 text-white"
                    placeholder="Your real estate company"
                  />
                </div>
                <div>
                  <Label className="text-white">License Number</Label>
                  <Input
                    value={formData.license}
                    onChange={(e) => setFormData(prev => ({ ...prev, license: e.target.value }))}
                    className="bg-white/10 border-luxury-gold/30 text-white"
                    placeholder="Your real estate license"
                  />
                </div>
                <div>
                  <Label className="text-white">Years of Experience</Label>
                  <Select
                    value={formData.experience}
                    onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}
                  >
                    <SelectTrigger className="bg-white/10 border-luxury-gold/30 text-white">
                      <SelectValue placeholder="Select experience level" />
                    </SelectTrigger>
                    <SelectContent className="bg-luxury-charcoal border-luxury-gold/30">
                      <SelectItem value="1-3" className="text-white">1-3 years</SelectItem>
                      <SelectItem value="4-7" className="text-white">4-7 years</SelectItem>
                      <SelectItem value="8-15" className="text-white">8-15 years</SelectItem>
                      <SelectItem value="15+" className="text-white">15+ years</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Multiple Properties */}
            <Card className="luxury-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <Home className="w-5 h-5" />
                    Property Listings ({formData.properties.length}/5)
                  </div>
                  {formData.properties.length < 5 && (
                    <Button
                      onClick={addProperty}
                      size="sm"
                      className="bg-luxury-gold text-luxury-dark hover:bg-luxury-gold/80"
                    >
                      + Add Property
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 max-h-96 overflow-y-auto">
                {formData.properties.map((property, index) => (
                  <div key={property.id} className="space-y-4 p-4 border border-luxury-gold/20 rounded-lg">
                    <div className="flex items-center justify-between">
                      <h4 className="text-white font-medium">Property {index + 1}</h4>
                      {formData.properties.length > 1 && (
                        <Button
                          onClick={() => removeProperty(property.id)}
                          size="sm"
                          variant="ghost"
                          className="text-red-400 hover:text-red-300"
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 gap-3">
                      <div>
                        <Label className="text-white text-sm">Property Address</Label>
                        <Input
                          value={property.propertyAddress}
                          onChange={(e) => updateProperty(property.id, 'propertyAddress', e.target.value)}
                          className="bg-white/10 border-luxury-gold/30 text-white"
                          placeholder="123 Main St, City, State"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label className="text-white text-sm">Property Type</Label>
                          <Select
                            value={property.propertyType}
                            onValueChange={(value) => updateProperty(property.id, 'propertyType', value)}
                          >
                            <SelectTrigger className="bg-white/10 border-luxury-gold/30 text-white">
                              <SelectValue placeholder="Type" />
                            </SelectTrigger>
                            <SelectContent className="bg-luxury-charcoal border-luxury-gold/30">
                              <SelectItem value="single-family" className="text-white">Single Family</SelectItem>
                              <SelectItem value="condo" className="text-white">Condominium</SelectItem>
                              <SelectItem value="townhouse" className="text-white">Townhouse</SelectItem>
                              <SelectItem value="luxury-estate" className="text-white">Luxury Estate</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-white text-sm">Listing Price</Label>
                          <Input
                            value={property.listingPrice}
                            onChange={(e) => updateProperty(property.id, 'listingPrice', e.target.value)}
                            className="bg-white/10 border-luxury-gold/30 text-white"
                            placeholder="$750,000"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <Label className="text-white text-sm">Beds</Label>
                          <Select
                            value={property.bedrooms}
                            onValueChange={(value) => updateProperty(property.id, 'bedrooms', value)}
                          >
                            <SelectTrigger className="bg-white/10 border-luxury-gold/30 text-white">
                              <SelectValue placeholder="Beds" />
                            </SelectTrigger>
                            <SelectContent className="bg-luxury-charcoal border-luxury-gold/30">
                              {[1,2,3,4,5,6,7,8].map(num => (
                                <SelectItem key={num} value={num.toString()} className="text-white">
                                  {num}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-white text-sm">Baths</Label>
                          <Select
                            value={property.bathrooms}
                            onValueChange={(value) => updateProperty(property.id, 'bathrooms', value)}
                          >
                            <SelectTrigger className="bg-white/10 border-luxury-gold/30 text-white">
                              <SelectValue placeholder="Baths" />
                            </SelectTrigger>
                            <SelectContent className="bg-luxury-charcoal border-luxury-gold/30">
                              {['1', '1.5', '2', '2.5', '3', '3.5', '4', '4.5', '5+'].map(num => (
                                <SelectItem key={num} value={num} className="text-white">
                                  {num}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-white text-sm">Sq Ft</Label>
                          <Input
                            value={property.squareFootage}
                            onChange={(e) => updateProperty(property.id, 'squareFootage', e.target.value)}
                            className="bg-white/10 border-luxury-gold/30 text-white"
                            placeholder="2,500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="flex gap-4 justify-center mt-8">
            <Button
              variant="outline"
              onClick={() => setShowSignupForm(false)}
              className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmitForm}
              className="btn-luxury-primary text-lg px-8 py-3"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              Complete Setup & Download Images
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const renderPricingModal = () => (
    showPricing && (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <Card className="luxury-card max-w-6xl w-full max-h-[90vh] overflow-y-auto">
          <CardHeader>
            <CardTitle className="text-center text-white text-3xl">
              Choose Your Plan
            </CardTitle>
            <p className="text-center text-gray-300">
              Unlock professional staging tools for your real estate business
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pricingPlans.map((plan, index) => (
                <Card key={plan.name} className={`relative ${plan.current ? 'border-luxury-gold' : 'border-luxury-gold/30'}`}>
                  {index === 1 && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-luxury-gold text-luxury-dark">
                        <Star className="w-3 h-3 mr-1" />
                        Popular
                      </Badge>
                    </div>
                  )}
                  <CardContent className="p-6 text-center">
                    <h3 className="font-bold text-white text-xl mb-2">{plan.name}</h3>
                    <p className="text-3xl font-bold text-luxury-gold mb-2">{plan.price}</p>
                    <p className="text-gray-300 mb-6">{plan.images}</p>
                    <ul className="space-y-2 mb-6">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="text-gray-300 text-sm flex items-center">
                          <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className={plan.current ? 'btn-luxury-primary' : 'btn-luxury-secondary'}
                      onClick={() => {
                        setSubscription(plan.name.toLowerCase().replace(' ', '') as any);
                        setShowPricing(false);
                        toast.success(`Switched to ${plan.name} plan!`);
                      }}
                    >
                      {plan.current ? 'Current Plan' : 'Select Plan'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button
                variant="outline"
                onClick={() => setShowPricing(false)}
                className="border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold/10"
              >
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  );

  return (
    <main className="min-h-screen">
      <Navigation />
      <div className="min-h-screen bg-luxury-dark">
        {/* Header */}
        <div className="bg-gradient-to-r from-luxury-dark to-luxury-charcoal py-16 pt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-6">
                Senior Agents <span className="text-luxury-gold">Pro Staging Studio</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Transform your property photos with AI-powered staging technology. Professional results in minutes.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Panel Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-300px)] min-h-[600px]">
            {/* Panel 1: Upload */}
            <div className="lg:col-span-1">
              {renderUploadPanel()}
            </div>

            {/* Panel 2: Preview/Configure */}
            <div className="lg:col-span-1">
              {renderPreviewPanel()}
            </div>

            {/* Panel 3: Finished Photos */}
            <div className="lg:col-span-1">
              {renderFinishedPanel()}
            </div>
          </div>
        </div>
      </div>
      
      {/* Modals */}
      {showSignupForm && renderSignupForm()}
      {renderPricingModal()}
      
      <Footer />
    </main>
  );
}
