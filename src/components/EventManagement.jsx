import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input, Textarea } from './ui/Input';
import { Sheet, SheetHeader, SheetContent, SheetTitle } from './ui/Sheet';
import { Calendar, Plus, MapPin, Clock, Users, CheckCircle } from 'lucide-react';
import { mockEvents } from '../data/mockData';

export const EventManagement = () => {
  const [events, setEvents] = useState(mockEvents);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [userRSVPs, setUserRSVPs] = useState({});
  const [newEvent, setNewEvent] = useState({
    name: '',
    description: '',
    dateTime: '',
    location: '',
    maxAttendees: ''
  });
  
  const handleCreateEvent = () => {
    const event = {
      eventId: `event-${Date.now()}`,
      clubId: 'club-1',
      ...newEvent,
      maxAttendees: parseInt(newEvent.maxAttendees) || 20,
      rsvpCount: 0
    };
    
    setEvents([...events, event]);
    setNewEvent({ name: '', description: '', dateTime: '', location: '', maxAttendees: '' });
    setShowCreateEvent(false);
  };
  
  const handleRSVP = (eventId) => {
    const isCurrentlyRSVPd = userRSVPs[eventId];
    
    setUserRSVPs(prev => ({
      ...prev,
      [eventId]: !isCurrentlyRSVPd
    }));
    
    setEvents(events.map(event =>
      event.eventId === eventId
        ? { 
            ...event, 
            rsvpCount: isCurrentlyRSVPd 
              ? event.rsvpCount - 1 
              : event.rsvpCount + 1 
          }
        : event
    ));
  };
  
  const formatDate = (dateTime) => {
    const date = new Date(dateTime);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const sortedEvents = [...events].sort((a, b) => new Date(a.dateTime) - new Date(b.dateTime));
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="display">Event Management</h1>
          <p className="caption mt-2">Create and manage club events and activities</p>
        </div>
        <Button onClick={() => setShowCreateEvent(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Event
        </Button>
      </div>
      
      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedEvents.map((event) => {
          const isUserRSVPd = userRSVPs[event.eventId];
          const isFull = event.rsvpCount >= event.maxAttendees;
          const isPast = new Date(event.dateTime) < new Date();
          
          return (
            <Card key={event.eventId} variant="elevated" className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-textPrimary mb-2">{event.name}</h3>
                    <p className="text-sm text-textSecondary line-clamp-2">{event.description}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-textSecondary">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{formatDate(event.dateTime)}</span>
                    </div>
                    <div className="flex items-center text-sm text-textSecondary">
                      <MapPin className="h-4 w-4 mr-2" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-textSecondary">
                      <Users className="h-4 w-4 mr-2" />
                      <span>{event.rsvpCount}/{event.maxAttendees} attending</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 pt-2">
                    {!isPast && (
                      <Button
                        variant={isUserRSVPd ? "secondary" : "primary"}
                        size="sm"
                        onClick={() => handleRSVP(event.eventId)}
                        disabled={!isUserRSVPd && isFull}
                        className="flex-1"
                      >
                        {isUserRSVPd ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            RSVP'd
                          </>
                        ) : isFull ? (
                          'Full'
                        ) : (
                          'RSVP'
                        )}
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedEvent(event)}
                    >
                      Details
                    </Button>
                  </div>
                  
                  {isPast && (
                    <div className="text-xs text-textSecondary bg-gray-100 px-2 py-1 rounded">
                      Past Event
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {/* Event Details Sheet */}
      <Sheet isOpen={!!selectedEvent} onClose={() => setSelectedEvent(null)}>
        {selectedEvent && (
          <>
            <SheetHeader>
              <SheetTitle>{selectedEvent.name}</SheetTitle>
            </SheetHeader>
            <SheetContent>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-textSecondary">{selectedEvent.description}</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-3 text-textSecondary" />
                    <span>{formatDate(selectedEvent.dateTime)}</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-3 text-textSecondary" />
                    <span>{selectedEvent.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-3 text-textSecondary" />
                    <span>{selectedEvent.rsvpCount} of {selectedEvent.maxAttendees} attending</span>
                  </div>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-md">
                  <h4 className="font-medium mb-2">Attendance Progress</h4>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min((selectedEvent.rsvpCount / selectedEvent.maxAttendees) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="text-sm text-textSecondary mt-1">
                    {Math.round((selectedEvent.rsvpCount / selectedEvent.maxAttendees) * 100)}% full
                  </p>
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => setSelectedEvent(null)}
                >
                  Close
                </Button>
              </div>
            </SheetContent>
          </>
        )}
      </Sheet>
      
      {/* Create Event Sheet */}
      <Sheet isOpen={showCreateEvent} onClose={() => setShowCreateEvent(false)}>
        <SheetHeader>
          <SheetTitle>Create New Event</SheetTitle>
        </SheetHeader>
        <SheetContent>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Event Name</label>
              <Input
                value={newEvent.name}
                onChange={(e) => setNewEvent({...newEvent, name: e.target.value})}
                placeholder="Enter event name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Description</label>
              <Textarea
                value={newEvent.description}
                onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                placeholder="Describe the event"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Date & Time</label>
              <Input
                type="datetime-local"
                value={newEvent.dateTime}
                onChange={(e) => setNewEvent({...newEvent, dateTime: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Location</label>
              <Input
                value={newEvent.location}
                onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                placeholder="Enter event location"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-1">Max Attendees</label>
              <Input
                type="number"
                value={newEvent.maxAttendees}
                onChange={(e) => setNewEvent({...newEvent, maxAttendees: e.target.value})}
                placeholder="Enter maximum number of attendees"
              />
            </div>
            <div className="flex space-x-2 pt-4">
              <Button onClick={handleCreateEvent} className="flex-1">
                Create Event
              </Button>
              <Button variant="outline" onClick={() => setShowCreateEvent(false)} className="flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};