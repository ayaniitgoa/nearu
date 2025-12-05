'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/store/authStore';
import { coachService } from '@/services/coachService';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CATEGORIES } from '@/lib/constants';
import { geoApi } from '@/lib/geoApi';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AddListingPage() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [formData, setFormData] = useState({
    name: '',
    country: 'IN',
    state: '',
    city: '',
    category: '',
    description: '',
    timing: '',
    fees: '',
    address: '',
  });
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    checkAuth();
    loadCountries();
  }, []);

  useEffect(() => {
    if (formData.country) {
      loadStates();
    }
  }, [formData.country]);

  useEffect(() => {
    if (formData.state) {
      loadCities();
    }
  }, [formData.state]);

  const loadCountries = () => {
    try {
      const data = geoApi.getCountries();
      setCountries(data);
    } catch (error) {
      console.error('Error loading countries:', error);
    }
  };

  const loadStates = () => {
    try {
      const data = geoApi.getStates(formData.country);
      setStates(data);
      setFormData({ ...formData, state: '', city: '' });
    } catch (error) {
      console.error('Error loading states:', error);
    }
  };

  const loadCities = () => {
    try {
      const data = geoApi.getCities(formData.country, formData.state);
      setCities(data);
      setFormData({ ...formData, city: '' });
    } catch (error) {
      console.error('Error loading cities:', error);
    }
  };

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      router.push('/dashboard/login');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    try {
      setSubmitting(true);
      // Build full address with state and country
      let fullAddress = formData.address || '';
      if (formData.state) {
        fullAddress = fullAddress ? `${fullAddress}, ${formData.state}` : formData.state;
      }
      const countryName = countries.find(c => c.code === formData.country)?.name || '';
      if (countryName) {
        fullAddress = fullAddress ? `${fullAddress}, ${countryName}` : countryName;
      }

      await coachService.createCoach({
        owner_id: user.id,
        name: formData.name,
        city: formData.city,
        category: formData.category,
        description: formData.description || null,
        timing: formData.timing || null,
        fees: formData.fees ? parseFloat(formData.fees) : null,
        address: fullAddress || null,
        images: null,
      });

      alert('Listing created successfully! It will be reviewed before being published.');
      router.push('/dashboard/manage');
    } catch (error) {
      console.error('Error creating listing:', error);
      alert('Failed to create listing. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/dashboard">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <CardTitle>Add New Coaching Listing</CardTitle>
            <CardDescription>
              Fill in the details to create a new listing
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Name <span className="text-red-500">*</span>
                </label>
                <Input
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Coaching center name"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Country <span className="text-red-500">*</span>
                </label>
                <Select
                  required
                  value={formData.country}
                  onValueChange={(value) =>
                    setFormData({ ...formData, country: value, state: '', city: '' })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.country && states.length > 0 && (
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    State/Province
                  </label>
                  <Select
                    value={formData.state}
                    onValueChange={(value) =>
                      setFormData({ ...formData, state: value, city: '' })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {states.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div>
                <label className="text-sm font-medium mb-2 block">
                  City <span className="text-red-500">*</span>
                </label>
                <Select
                  required
                  value={formData.city}
                  onValueChange={(value) =>
                    setFormData({ ...formData, city: value })
                  }
                  disabled={!formData.country}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city} value={city}>
                        {city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Category <span className="text-red-500">*</span>
                  </label>
                  <Select
                    required
                    value={formData.category}
                    onValueChange={(value) =>
                      setFormData({ ...formData, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Description
                </label>
                <textarea
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Describe your coaching center..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Timing</label>
                  <Input
                    value={formData.timing}
                    onChange={(e) =>
                      setFormData({ ...formData, timing: e.target.value })
                    }
                    placeholder="e.g., Mon-Fri 6-8 PM"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Fees (₹/month)</label>
                  <Input
                    type="number"
                    value={formData.fees}
                    onChange={(e) =>
                      setFormData({ ...formData, fees: e.target.value })
                    }
                    placeholder="5000"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Address</label>
                <Input
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  placeholder="Full address"
                />
              </div>

              <div className="flex gap-4">
                <Button type="submit" disabled={submitting}>
                  {submitting ? 'Creating...' : 'Create Listing'}
                </Button>
                <Link href="/dashboard/manage">
                  <Button type="button" variant="outline">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

