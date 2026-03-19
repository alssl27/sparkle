import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ChefHat, 
  Sofa, 
  DoorOpen, 
  Bath, 
  User, 
  Home as HomeIcon,
  Sparkles
} from 'lucide-react';

const ROOMS = [
  { id: 'kitchen', name: 'Kitchen', icon: ChefHat, color: 'bg-orange-100 text-orange-700' },
  { id: 'living-room', name: 'Living Room', icon: Sofa, color: 'bg-blue-100 text-blue-700' },
  { id: 'hallway', name: 'Hallway', icon: DoorOpen, color: 'bg-stone-100 text-stone-700' },
  { id: 'bathroom', name: 'Bathroom', icon: Bath, color: 'bg-cyan-100 text-cyan-700' },
  { id: 'annas-room', name: 'Annas Room', icon: User, color: 'bg-rose-100 text-rose-700' },
  { id: 'my-room', name: 'My Room', icon: HomeIcon, color: 'bg-emerald-100 text-emerald-700' },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F5F0] text-stone-800 p-6 md:p-12">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles size={14} />
            Sparkle & Shine
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-serif italic tracking-tight mb-4">
            Cleaning Day
          </h1>
          <p className="text-stone-500 font-serif text-lg">Select a room to start your cleaning journey.</p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROOMS.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={`/room/${room.id}`}
                className="group relative block bg-white p-8 rounded-[2rem] border border-stone-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                <div className={`inline-flex p-4 rounded-2xl mb-6 transition-transform group-hover:scale-110 ${room.color}`}>
                  <room.icon size={32} />
                </div>
                <h2 className="text-2xl font-serif mb-2">{room.name}</h2>
                <p className="text-stone-400 text-sm uppercase tracking-widest">View Checklist</p>
                
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="text-emerald-400" size={20} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <footer className="mt-20 pt-12 border-t border-stone-200 text-center text-stone-400 text-xs uppercase tracking-[0.2em]">
          Stay organized • Stay clean • Stay happy
        </footer>
      </div>
    </div>
  );
}
