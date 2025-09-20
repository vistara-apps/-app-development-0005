import React from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { Users, Calendar, MessageCircle, DollarSign, TrendingUp } from 'lucide-react';
import { mockMembers, mockEvents, mockFundraisers } from '../data/mockData';

export const Dashboard = () => {
  const activeMembers = mockMembers.filter(m => m.membershipStatus === 'active').length;
  const upcomingEvents = mockEvents.filter(e => new Date(e.dateTime) > new Date()).length;
  const totalFundraisingGoal = mockFundraisers.reduce((sum, f) => sum + f.goalAmount, 0);
  const totalFundraisingCurrent = mockFundraisers.reduce((sum, f) => sum + f.currentAmount, 0);
  
  const stats = [
    {
      title: 'Active Members',
      value: activeMembers,
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Upcoming Events',
      value: upcomingEvents,
      icon: Calendar,
      color: 'text-green-600'
    },
    {
      title: 'Fundraising Progress',
      value: `${Math.round((totalFundraisingCurrent / totalFundraisingGoal) * 100)}%`,
      icon: DollarSign,
      color: 'text-purple-600'
    },
    {
      title: 'Growth Rate',
      value: '+12%',
      icon: TrendingUp,
      color: 'text-orange-600'
    }
  ];
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="display">Dashboard</h1>
        <p className="caption mt-2">Overview of your club's activity and performance</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} variant="elevated">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="caption">{stat.title}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Recent Member Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockMembers.slice(0, 3).map((member) => (
                <div key={member.memberId} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{member.name}</p>
                    <p className="caption">{member.membershipStatus === 'active' ? 'Active member' : 'Pending approval'}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    member.membershipStatus === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {member.membershipStatus}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card variant="elevated">
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockEvents.slice(0, 3).map((event) => (
                <div key={event.eventId} className="border-l-4 border-primary pl-4">
                  <p className="text-sm font-medium">{event.name}</p>
                  <p className="caption">{new Date(event.dateTime).toLocaleDateString()}</p>
                  <p className="caption">{event.rsvpCount}/{event.maxAttendees} attending</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};