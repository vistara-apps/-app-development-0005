import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input, Textarea } from './ui/Input';
import { Sheet, SheetHeader, SheetContent, SheetTitle } from './ui/Sheet';
import { DollarSign, Plus, Target, TrendingUp, Calendar } from 'lucide-react';
import { mockFundraisers } from '../data/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';

export const Fundraising = () => {
  const [fundraisers, setFundraisers] = useState(mockFundraisers);
  const [selectedFundraiser, setSelectedFundraiser] = useState(null);
  const [showCreateFundraiser, setShowCreateFundraiser] = useState(false);
  const [donationAmount, setDonationAmount] = useState('');
  const [paid, setPaid] = useState({});
  const [newFundraiser, setNewFundraiser] = useState({
    name: '',
    description: '',
    goalAmount: '',
    endDate: ''
  });
  
  const { createSession } = usePaymentContext();
  
  const handleCreateFundraiser = () => {
    const fundraiser = {
      fundraiserId: `fund-${Date.now()}`,
      clubId: 'club-1',
      ...newFundraiser,
      goalAmount: parseInt(newFundraiser.goalAmount) || 100,
      currentAmount: 0,
      startDate: new Date().toISOString().split('T')[0]
    };
    
    setFundraisers([...fundraisers, fundraiser]);
    setNewFundraiser({ name: '', description: '', goalAmount: '', endDate: '' });
    setShowCreateFundraiser(false);
  };
  
  const handleDonate = async (fundraiserId) => {
    try {
      const amount = donationAmount || '0.001';
      await createSession(`$${amount}`);
      
      // Update fundraiser amount
      setFundraisers(fundraisers.map(f =>
        f.fundraiserId === fundraiserId
          ? { ...f, currentAmount: f.currentAmount + parseFloat(amount) }
          : f
      ));
      
      setPaid(prev => ({ ...prev, [fundraiserId]: true }));
      setDonationAmount('');
      alert(`Thank you for your donation of $${amount}!`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please make sure your wallet is connected.');
    }
  };
  
  const getProgress = (current, goal) => {
    return Math.min((current / goal) * 100, 100);
  };
  
  const getDaysRemaining = (endDate) => {
    const end = new Date(endDate);
    const now = new Date();
    const diffTime = end - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="display">Fundraising</h1>
          <p className="caption mt-2">Manage club fundraising campaigns and donations</p>
        </div>
        <Button onClick={() => setShowCreateFundraiser(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Campaign
        </Button>
      </div>
      
      {/* Fundraising Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="caption">Total Raised</p>
                <p className="text-2xl font-bold text-green-600">
                  ${fundraisers.reduce((sum, f) => sum + f.currentAmount, 0)}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="caption">Active Campaigns</p>
                <p className="text-2xl font-bold text-blue-600">{fundraisers.length}</p>
              </div>
              <Target className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card variant="elevated">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="caption">Success Rate</p>
                <p className="text-2xl font-bold text-purple-600">
                  {Math.round((fundraisers.reduce((sum, f) => sum + f.currentAmount, 0) / 
                    fundraisers.reduce((sum, f) => sum + f.goalAmount, 0)) * 100)}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Fundraising Campaigns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {fundraisers.map((fundraiser) => {
          const progress = getProgress(fundraiser.currentAmount, fundraiser.goalAmount);
          const daysRemaining = getDaysRemaining(fundraiser.endDate);
          
          return (
            <Card key={fundraiser.fundraiserId} variant="elevated" className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-textPrimary mb-2">{fundraiser.name}</h3>
                    <p className="text-sm text-textSecondary line-clamp-2">{fundraiser.description}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-textSecondary">Progress</span>
                      <span className="text-sm font-medium">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-textSecondary">
                        ${fundraiser.currentAmount} raised
                      </span>
                      <span className="font-medium">
                        Goal: ${fundraiser.goalAmount}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center text-sm text-textSecondary">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{daysRemaining > 0 ? `${daysRemaining} days left` : 'Campaign ended'}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedFundraiser(fundraiser)}
                    >
                      Donate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {/* Donation Sheet */}
      <Sheet isOpen={!!selectedFundraiser} onClose={() => setSelectedFundraiser(null)}>
        {selectedFundraiser && (
          <>
            <SheetHeader>
              <SheetTitle>Donate to {selectedFundraiser.name}</SheetTitle>
            </SheetHeader>
            <SheetContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2">Campaign Details</h4>
                  <p className="text-textSecondary">{selectedFundraiser.description}</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-md space-y-3">
                  <div className="flex justify-between">
                    <span className="text-textSecondary">Raised so far</span>
                    <span className="font-medium">${selectedFundraiser.currentAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textSecondary">Goal</span>
                    <span className="font-medium">${selectedFundraiser.goalAmount}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full"
                      style={{ width: `${getProgress(selectedFundraiser.currentAmount, selectedFundraiser.goalAmount)}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-textSecondary mb-2">
                    Donation Amount (USD)
                  </label>
                  <Input
                    type="number"
                    value={donationAmount}
                    onChange={(e) => setDonationAmount(e.target.value)}
                    placeholder="Enter amount (e.g., 10.00)"
                    min="0.001"
                    step="0.001"
                  />
                  <p className="text-xs text-textSecondary mt-1">
                    Minimum donation: $0.001
                  </p>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {['5', '10', '25'].map((amount) => (
                    <Button
                      key={amount}
                      variant="outline"
                      size="sm"
                      onClick={() => setDonationAmount(amount)}
                    >
                      ${amount}
                    </Button>
                  ))}
                </div>
                
                <div className="space-y-2 pt-4">
                  <Button 
                    className="w-full"
                    onClick={() => handleDonate(selectedFundraiser.fundraiserId)}
                    disabled={!donationAmount || parseFloat(donationAmount) < 0.001}
                  >
                    <DollarSign className="h-4 w-4 mr-2" />
                    Donate ${donationAmount || '0.00'}
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => {
                      setSelectedFundraiser(null);
                      setDonationAmount('');
                    }}
                  >
                    Cancel
                  </Button>
                </div>
                
                <div className="text-xs text-textSecondary bg-blue-50 p-3 rounded">
                  <p>🔒 Secure payments powered by Base blockchain</p>
                  <p>All donations are processed securely through your connected wallet.</p>
                </div>
              </div>
            </SheetContent>
          </>
        )}
      </Sheet>
      
      {/* Create Fundraiser Sheet */}
      <Sheet isOpen={showCreateFundraiser} onClose={() => setShowCreateFundraiser(false)}>
        <SheetHeader>
          <SheetTitle>Create Fundraising Campaign</SheetTitle>
        </SheetHeader>
        <SheetContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Campaign Name</label>
              <Input
                value={newFundraiser.name}
                onChange={(e) => setNewFundraiser({...newFundraiser, name: e.target.value})}
                placeholder="Enter campaign name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Description</label>
              <Textarea
                value={newFundraiser.description}
                onChange={(e) => setNewFundraiser({...newFundraiser, description: e.target.value})}
                placeholder="Describe what you're raising funds for"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Goal Amount ($)</label>
              <Input
                type="number"
                value={newFundraiser.goalAmount}
                onChange={(e) => setNewFundraiser({...newFundraiser, goalAmount: e.target.value})}
                placeholder="Enter target amount"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">End Date</label>
              <Input
                type="date"
                value={newFundraiser.endDate}
                onChange={(e) => setNewFundraiser({...newFundraiser, endDate: e.target.value})}
              />
            </div>
            <div className="flex space-x-2 pt-4">
              <Button onClick={handleCreateFundraiser} className="flex-1">
                Create Campaign
              </Button>
              <Button variant="outline" onClick={() => setShowCreateFundraiser(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};