import React, { useState, useMemo } from 'react';
import type { CommunityGroup, CommunityMember } from '../types';

interface CommunityPageProps {
  onReset: () => void;
}

// Mock Data
const mockGroups: CommunityGroup[] = [
  { id: 'g1', name: 'Mindful Mornings', description: 'Start your day with intention and meditation.', members: 128 },
  { id: 'g2', name: 'Fitness Friends', description: 'Share workout tips and stay accountable.', members: 256 },
  { id: 'g3', name: 'Creative Journaling Club', description: 'Explore your thoughts through writing and art.', members: 94 },
  { id: 'g4', name: 'Anxiety Support Circle', description: 'A safe space to share and listen.', members: 152 },
];

const mockMembers: CommunityMember[] = [
  { id: 'user_11b3', name: 'Alex_P', sharedGoal: 'Practicing daily gratitude', online: true, phone: '555-0101' },
  { id: 'user_a4c1', name: 'Benny_G', sharedGoal: 'Improving sleep hygiene', online: false, phone: '555-0102' },
  { id: 'user_9f2d', name: 'Chloe_R', sharedGoal: 'Building a consistent workout routine', online: true, phone: '555-0103' },
  { id: 'user_d7e5', name: 'David_L', sharedGoal: 'Managing stress from work', online: true, phone: '555-0104' },
  { id: 'user_3a8h', name: 'Eva_M', sharedGoal: 'Connecting with others', online: false, phone: '555-0105' },
];

// Icons
const SearchIcon = () => <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" /></svg>;
const UserGroupIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const UserIcon = () => <svg className="w-8 h-8 text-slate-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" /></svg>;

const ChatModal: React.FC<{ member: CommunityMember; onClose: () => void }> = ({ member, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-md flex flex-col">
            <div className="p-4 border-b flex justify-between items-center">
                <h2 className="text-xl font-bold text-slate-800">Chat with {member.name}</h2>
                <button onClick={onClose} className="text-slate-500 hover:text-slate-800">&times;</button>
            </div>
            <div className="p-4 h-64 overflow-y-auto bg-slate-50">
                {/* Mock chat messages */}
                <p className="text-sm text-slate-500 text-center mb-2">This is the beginning of your conversation.</p>
                <div className="text-sm p-2 rounded-lg bg-blue-100 text-blue-900 self-start max-w-xs">Hey! Nice to connect.</div>
            </div>
            <div className="p-4 border-t flex gap-2">
                <input type="text" placeholder="Type a message..." className="flex-grow px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500" />
                <button className="bg-blue-600 text-white font-semibold px-4 rounded-lg hover:bg-blue-700">Send</button>
            </div>
        </div>
    </div>
);

const CommunityMemberCard: React.FC<{ member: CommunityMember; onMessage: (member: CommunityMember) => void }> = ({ member, onMessage }) => (
    <li className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border border-slate-200">
        <div className="flex items-center">
            <div className="relative p-1 rounded-full bg-slate-200 mr-4">
                <UserIcon />
                <span className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-white ${member.online ? 'bg-green-400' : 'bg-slate-400'}`}></span>
            </div>
            <div>
                <p className="font-bold text-slate-800">{member.name}</p>
                <p className="text-sm text-slate-500">{member.sharedGoal}</p>
            </div>
        </div>
        <div className="flex items-center gap-1 sm:gap-2">
            <button onClick={() => onMessage(member)} className="px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors">Message</button>
            <a href={`tel:${member.phone}`} className="px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-green-500 text-white hover:bg-green-600 transition-colors">Call</a>
            <button onClick={() => alert(`Inviting ${member.name}...`)} className="px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-slate-500 text-white hover:bg-slate-600 transition-colors">Invite</button>
        </div>
    </li>
);

const GroupDetailView: React.FC<{ group: CommunityGroup; onBack: () => void; onMessage: (member: CommunityMember) => void; }> = ({ group, onBack, onMessage }) => (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
        <button onClick={onBack} className="text-sm text-blue-600 hover:underline mb-4">
            &larr; Back to all groups
        </button>
        <h1 className="text-3xl font-bold text-slate-800">{group.name}</h1>
        <p className="text-slate-600 mt-2 mb-6">{group.description}</p>
        <section>
          <h2 className="text-2xl font-bold text-slate-700 mb-4">Members ({mockMembers.length})</h2>
          <ul className="space-y-3">
              {mockMembers.map(member => (
                  <CommunityMemberCard key={member.id} member={member} onMessage={onMessage}/>
              ))}
          </ul>
        </section>
    </div>
);


const CommunityPage: React.FC<CommunityPageProps> = ({ onReset }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [joinedGroups, setJoinedGroups] = useState<Set<string>>(new Set());
  const [view, setView] = useState<'list' | 'group'>('list');
  const [selectedGroup, setSelectedGroup] = useState<CommunityGroup | null>(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [currentChatMember, setCurrentChatMember] = useState<CommunityMember | null>(null);

  const handleOpenChat = (member: CommunityMember) => {
      setCurrentChatMember(member);
      setIsChatOpen(true);
  };
  
  const handleCloseChat = () => {
      setIsChatOpen(false);
      setCurrentChatMember(null);
  };

  const handleJoinToggle = (e: React.MouseEvent, groupId: string) => {
    e.stopPropagation(); // Prevent card click event
    setJoinedGroups(prev => {
      const newSet = new Set(prev);
      if (newSet.has(groupId)) {
        newSet.delete(groupId);
      } else {
        newSet.add(groupId);
      }
      return newSet;
    });
  };

  const handleViewGroup = (group: CommunityGroup) => {
    setSelectedGroup(group);
    setView('group');
  };

  const filteredGroups = useMemo(() => 
    mockGroups.filter(g => g.name.toLowerCase().includes(searchQuery.toLowerCase())), 
    [searchQuery]
  );
  
  const filteredMembers = useMemo(() => 
    mockMembers.filter(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.sharedGoal.toLowerCase().includes(searchQuery.toLowerCase())), 
    [searchQuery]
  );
  
  if (view === 'group' && selectedGroup) {
      return (
        <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
            {isChatOpen && currentChatMember && <ChatModal member={currentChatMember} onClose={handleCloseChat} />}
            <GroupDetailView group={selectedGroup} onBack={() => setView('list')} onMessage={handleOpenChat} />
        </div>
      );
  }

  return (
    <div className="container mx-auto max-w-4xl p-4 sm:p-6 md:p-8">
      {isChatOpen && currentChatMember && <ChatModal member={currentChatMember} onClose={handleCloseChat} />}
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Community Hub</h1>
        <p className="text-slate-600 mb-6">Connect with groups and peers who share your wellness goals.</p>

        <div className="relative mb-8">
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search groups or members..." className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><SearchIcon /></div>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-700 mb-4 flex items-center gap-2"><UserGroupIcon /> Community Groups</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {filteredGroups.map(group => (
              <div key={group.id} onClick={() => handleViewGroup(group)} className="bg-slate-50 p-4 rounded-lg border-2 border-slate-200 flex flex-col hover:border-blue-400 hover:shadow-md cursor-pointer transition-all">
                <h3 className="font-bold text-lg text-slate-800">{group.name}</h3>
                <p className="text-sm text-slate-500 flex-grow">{group.description}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm font-medium text-slate-600">{group.members} members</span>
                  <button onClick={(e) => handleJoinToggle(e, group.id)} className={`px-4 py-1.5 text-sm font-semibold rounded-lg transition-colors ${joinedGroups.has(group.id) ? 'bg-white border border-slate-400 text-slate-600 hover:bg-slate-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
                    {joinedGroups.has(group.id) ? 'Leave' : 'Join'}
                  </button>
                </div>
              </div>
            ))}
             {filteredGroups.length === 0 && <p className="text-slate-500 sm:col-span-2">No groups found matching your search.</p>}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-700 mb-4">Community Members</h2>
          <ul className="space-y-3">
            {filteredMembers.map(member => (
              <CommunityMemberCard key={member.id} member={member} onMessage={handleOpenChat} />
            ))}
             {filteredMembers.length === 0 && <p className="text-slate-500">No members found matching your search.</p>}
          </ul>
        </section>
      </div>
      <button onClick={onReset} className="mt-8 text-sm text-slate-500 hover:text-slate-800 hover:underline">&larr; Back to start</button>
    </div>
  );
};

export default CommunityPage;