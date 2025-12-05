'use client';

import { useState, useEffect } from 'react';
import { coachService } from '@/services/coachService';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X, RefreshCw } from 'lucide-react';

export default function AdminPage() {
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCoaches();
  }, []);

  const loadCoaches = async () => {
    try {
      setLoading(true);
      const data = await coachService.getAllCoaches();
      setCoaches(data);
    } catch (error) {
      console.error('Error loading coaches:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (id, isApproved) => {
    try {
      await coachService.updateApprovalStatus(id, isApproved);
      setCoaches(
        coaches.map((coach) =>
          coach.id === id ? { ...coach, is_approved: isApproved } : coach
        )
      );
      alert(`Listing ${isApproved ? 'approved' : 'disabled'} successfully`);
    } catch (error) {
      console.error('Error updating approval:', error);
      alert('Failed to update approval status');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
          <p className="text-gray-600">Manage all coaching listings</p>
        </div>

        <div className="mb-4 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Total Listings: {coaches.length} | Approved: {coaches.filter(c => c.is_approved).length} | Pending: {coaches.filter(c => !c.is_approved).length}
          </div>
          <Button variant="outline" onClick={loadCoaches}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>

        {coaches.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-gray-500">No listings found</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {coaches.map((coach) => (
              <Card key={coach.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{coach.name}</CardTitle>
                      <CardDescription>
                        {coach.category} • {coach.city} • Owner: {coach.owner_id.slice(0, 8)}...
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      {coach.is_approved ? (
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                          <Check className="h-4 w-4" />
                          Approved
                        </span>
                      ) : (
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                          <X className="h-4 w-4" />
                          Pending
                        </span>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {coach.description || 'No description'}
                  </p>
                  <div className="flex gap-2">
                    {!coach.is_approved && (
                      <Button
                        onClick={() => handleApproval(coach.id, true)}
                        className="flex items-center gap-2"
                      >
                        <Check className="h-4 w-4" />
                        Approve
                      </Button>
                    )}
                    {coach.is_approved && (
                      <Button
                        variant="destructive"
                        onClick={() => handleApproval(coach.id, false)}
                        className="flex items-center gap-2"
                      >
                        <X className="h-4 w-4" />
                        Disable
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

