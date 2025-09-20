import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Avatar } from './ui/Avatar';
import { Sheet, SheetHeader, SheetContent, SheetTitle } from './ui/Sheet';
import { Users, Plus, Search, Mail, Phone, Calendar } from 'lucide-react';
import { mockMembers } from '../data/mockData';

export const MembershipManagement = () => {
  const [members, setMembers] = useState(mockMembers);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMember, setSelectedMember] = useState(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    walletAddress: ''
  });
  
  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleAddMember = () => {
    const member = {
      memberId: `member-${Date.now()}`,
      clubId: 'club-1',
      ...newMember,
      membershipStatus: 'pending',
      joinDate: new Date().toISOString().split('T')[0],
      paymentHistory: []
    };
    
    setMembers([...members, member]);
    setNewMember({ name: '', email: '', phoneNumber: '', walletAddress: '' });
    setShowAddMember(false);
  };
  
  const handleStatusChange = (memberId, newStatus) => {
    setMembers(members.map(member =>
      member.memberId === memberId
        ? { ...member, membershipStatus: newStatus }
        : member
    ));
  };
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="display">Membership Management</h1>
          <p className="caption mt-2">Manage your club members and their details</p>
        </div>
        <Button onClick={() => setShowAddMember(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Add Member
        </Button>
      </div>
      
      {/* Search and Filters */}
      <Card variant="elevated">
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-textSecondary" />
            <Input
              placeholder="Search members by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
          </div>
        </CardContent>
      </Card>
      
      {/* Members List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMembers.map((member) => (
          <Card key={member.memberId} variant="elevated" className="cursor-pointer hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <Avatar name={member.name} />
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-textPrimary truncate">{member.name}</h3>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center text-sm text-textSecondary">
                      <Mail className="h-3 w-3 mr-1" />
                      <span className="truncate">{member.email}</span>
                    </div>
                    <div className="flex items-center text-sm text-textSecondary">
                      <Phone className="h-3 w-3 mr-1" />
                      <span>{member.phoneNumber}</span>
                    </div>
                    <div className="flex items-center text-sm text-textSecondary">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>Joined {new Date(member.joinDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      member.membershipStatus === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {member.membershipStatus}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedMember(member)}
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Member Details Sheet */}
      <Sheet isOpen={!!selectedMember} onClose={() => setSelectedMember(null)}>
        {selectedMember && (
          <>
            <SheetHeader>
              <SheetTitle>Member Details</SheetTitle>
            </SheetHeader>
            <SheetContent>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Avatar name={selectedMember.name} />
                  <div>
                    <h3 className="font-medium">{selectedMember.name}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      selectedMember.membershipStatus === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {selectedMember.membershipStatus}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-textSecondary">Email</label>
                    <p className="text-textPrimary">{selectedMember.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-textSecondary">Phone</label>
                    <p className="text-textPrimary">{selectedMember.phoneNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-textSecondary">Wallet Address</label>
                    <p className="text-textPrimary font-mono text-sm">{selectedMember.walletAddress}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-textSecondary">Join Date</label>
                    <p className="text-textPrimary">{new Date(selectedMember.joinDate).toLocaleDateString()}</p>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Payment History</h4>
                  {selectedMember.paymentHistory.length > 0 ? (
                    <div className="space-y-2">
                      {selectedMember.paymentHistory.map((payment, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                          <span className="text-sm">{payment.type}</span>
                          <div className="text-right">
                            <div className="text-sm font-medium">{payment.amount}</div>
                            <div className="text-xs text-textSecondary">{new Date(payment.date).toLocaleDateString()}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-textSecondary text-sm">No payment history</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  {selectedMember.membershipStatus === 'pending' && (
                    <Button 
                      className="w-full"
                      onClick={() => handleStatusChange(selectedMember.memberId, 'active')}
                    >
                      Approve Membership
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => setSelectedMember(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </SheetContent>
          </>
        )}
      </Sheet>
      
      {/* Add Member Sheet */}
      <Sheet isOpen={showAddMember} onClose={() => setShowAddMember(false)}>
        <SheetHeader>
          <SheetTitle>Add New Member</SheetTitle>
        </SheetHeader>
        <SheetContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Name</label>
              <Input
                value={newMember.name}
                onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                placeholder="Enter member name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Email</label>
              <Input
                type="email"
                value={newMember.email}
                onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                placeholder="Enter email address"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Phone Number</label>
              <Input
                value={newMember.phoneNumber}
                onChange={(e) => setNewMember({...newMember, phoneNumber: e.target.value})}
                placeholder="Enter phone number"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Wallet Address</label>
              <Input
                value={newMember.walletAddress}
                onChange={(e) => setNewMember({...newMember, walletAddress: e.target.value})}
                placeholder="Enter wallet address"
              />
            </div>
            <div className="flex space-x-2 pt-4">
              <Button onClick={handleAddMember} className="flex-1">
                Add Member
              </Button>
              <Button variant="outline" onClick={() => setShowAddMember(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};