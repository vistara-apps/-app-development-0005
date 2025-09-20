import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input, Textarea } from './ui/Input';
import { Avatar } from './ui/Avatar';
import { Send, MessageCircle, Users, Bot } from 'lucide-react';
import { mockCommunications, mockMembers } from '../data/mockData';

export const Communication = () => {
  const [messages, setMessages] = useState(mockCommunications);
  const [newMessage, setNewMessage] = useState('');
  const [chatMode, setChatMode] = useState('general'); // 'general' or 'agent'
  const [agentMessages, setAgentMessages] = useState([
    {
      id: 'agent-1',
      sender: 'agent',
      message: 'Hello! I\'m here to help with common questions about our club. You can ask me about membership fees, training schedules, or upcoming events.',
      timestamp: new Date().toISOString()
    }
  ]);
  const [agentInput, setAgentInput] = useState('');
  
  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        communicationId: `comm-${Date.now()}`,
        clubId: 'club-1',
        senderWalletAddress: '0x123...',
        message: newMessage,
        timestamp: new Date().toISOString(),
        recipientType: 'all'
      };
      
      setMessages([...messages, message]);
      setNewMessage('');
    }
  };
  
  const handleAgentChat = () => {
    if (agentInput.trim()) {
      // Add user message
      const userMessage = {
        id: `user-${Date.now()}`,
        sender: 'user',
        message: agentInput,
        timestamp: new Date().toISOString()
      };
      
      // Generate agent response based on input
      let agentResponse = '';
      const input = agentInput.toLowerCase();
      
      if (input.includes('membership') || input.includes('fee')) {
        agentResponse = 'Membership fees are $30 per month. You can pay through the fundraising section or contact an admin for payment arrangements.';
      } else if (input.includes('training') || input.includes('schedule')) {
        agentResponse = 'We have regular training sessions every Tuesday and Thursday at 6 PM at the Local Sports Center. Check the Events section for detailed schedules.';
      } else if (input.includes('event') || input.includes('tournament')) {
        agentResponse = 'Our next major event is the Inter-club Championship on January 27th. You can RSVP in the Events section!';
      } else if (input.includes('location') || input.includes('where')) {
        agentResponse = 'Our main training location is at the Local Sports Center, Court 1. For tournaments, we use the Central Sports Complex.';
      } else {
        agentResponse = 'I can help you with information about membership fees, training schedules, events, and locations. What would you like to know more about?';
      }
      
      const agentMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        message: agentResponse,
        timestamp: new Date().toISOString()
      };
      
      setAgentMessages([...agentMessages, userMessage, agentMessage]);
      setAgentInput('');
    }
  };
  
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };
  
  const getMemberName = (walletAddress) => {
    const member = mockMembers.find(m => m.walletAddress === walletAddress);
    return member ? member.name : 'Unknown Member';
  };
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="display">Communication</h1>
        <p className="caption mt-2">Stay connected with your club members</p>
      </div>
      
      {/* Communication Tabs */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setChatMode('general')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            chatMode === 'general'
              ? 'bg-white text-primary shadow-sm'
              : 'text-textSecondary hover:text-textPrimary'
          }`}
        >
          <MessageCircle className="h-4 w-4 inline mr-2" />
          General Chat
        </button>
        <button
          onClick={() => setChatMode('agent')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            chatMode === 'agent'
              ? 'bg-white text-primary shadow-sm'
              : 'text-textSecondary hover:text-textPrimary'
          }`}
        >
          <Bot className="h-4 w-4 inline mr-2" />
          Chat Agent
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Area */}
        <div className="lg:col-span-2">
          <Card variant="elevated" className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle>
                {chatMode === 'general' ? (
                  <>
                    <MessageCircle className="h-5 w-5 inline mr-2" />
                    Club Discussion
                  </>
                ) : (
                  <>
                    <Bot className="h-5 w-5 inline mr-2" />
                    Chat Assistant
                  </>
                )}
              </CardTitle>
            </CardHeader>
            
            {/* Messages */}
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {chatMode === 'general' ? (
                  messages.map((message) => (
                    <div key={message.communicationId} className="flex space-x-3">
                      <Avatar name={getMemberName(message.senderWalletAddress)} variant="groupSm" />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm font-medium">{getMemberName(message.senderWalletAddress)}</span>
                          <span className="text-xs text-textSecondary">{formatTime(message.timestamp)}</span>
                        </div>
                        <p className="text-sm text-textPrimary mt-1">{message.message}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  agentMessages.map((message) => (
                    <div key={message.id} className={`flex space-x-3 ${message.sender === 'user' ? 'justify-end' : ''}`}>
                      {message.sender === 'agent' && (
                        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                          <Bot className="h-4 w-4 text-white" />
                        </div>
                      )}
                      <div className={`max-w-xs lg:max-w-md ${message.sender === 'user' ? 'order-1' : ''}`}>
                        <div className={`p-3 rounded-lg ${
                          message.sender === 'user' 
                            ? 'bg-primary text-white' 
                            : 'bg-gray-100 text-textPrimary'
                        }`}>
                          <p className="text-sm">{message.message}</p>
                        </div>
                        <span className="text-xs text-textSecondary mt-1 block">{formatTime(message.timestamp)}</span>
                      </div>
                      {message.sender === 'user' && (
                        <Avatar name="You" variant="groupSm" />
                      )}
                    </div>
                  ))
                )}
              </div>
              
              {/* Message Input */}
              <div className="flex space-x-2">
                <Input
                  value={chatMode === 'general' ? newMessage : agentInput}
                  onChange={(e) => chatMode === 'general' ? setNewMessage(e.target.value) : setAgentInput(e.target.value)}
                  placeholder={chatMode === 'general' ? "Type your message..." : "Ask me about the club..."}
                  onKeyPress={(e) => e.key === 'Enter' && (chatMode === 'general' ? handleSendMessage() : handleAgentChat())}
                  className="flex-1"
                />
                <Button 
                  onClick={chatMode === 'general' ? handleSendMessage : handleAgentChat}
                  disabled={chatMode === 'general' ? !newMessage.trim() : !agentInput.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Member List */}
        <div className="lg:col-span-1">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>
                <Users className="h-5 w-5 inline mr-2" />
                Online Members
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockMembers.filter(m => m.membershipStatus === 'active').map((member) => (
                  <div key={member.memberId} className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar name={member.name} variant="groupSm" />
                      <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-400 rounded-full border border-white"></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-textPrimary truncate">{member.name}</p>
                      <p className="text-xs text-textSecondary">Online</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Quick Actions */}
          {chatMode === 'agent' && (
            <Card variant="elevated" className="mt-4">
              <CardHeader>
                <CardTitle>Quick Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {[
                    'What are the membership fees?',
                    'When is the next training?',
                    'Where do we play?',
                    'Upcoming tournaments?'
                  ].map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="w-full text-left justify-start"
                      onClick={() => setAgentInput(question)}
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};