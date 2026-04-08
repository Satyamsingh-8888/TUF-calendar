'use client';
import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameDay, isWithinInterval, addMonths, subMonths, isSameMonth } from 'date-fns';
import { ChevronLeft, ChevronRight, Sparkles, MessageSquare, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// FEATURE: Holiday Markers 
const HOLIDAYS = [
  { date: new Date(2022, 0, 1), name: "New Year's Day" },
  { date: new Date(2022, 7, 15), name: "Independence Day" },
  { date: new Date(2022, 11, 25), name: "Christmas" },
];

export default function CalendarComponent() {
  const [currentDate, setCurrentDate] = useState(new Date(2022, 0, 1)); 
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({ start: null, end: null });
  const [notes, setNotes] = useState("");

  // FEATURE: Theme/Image switching 
  const monthImages = [
    "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=1000", // Jan
    "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=1000", // Feb
    "https://images.unsplash.com/photo-1462273106821-38f18c895969?q=80&w=1000", // Mar
    "https://images.unsplash.com/photo-1495107336281-19951570dfa3?q=80&w=1000", // Apr
    "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=1000", // May
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000", // Jun
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000", // Jul
    "https://images.unsplash.com/photo-1508817628294-5a453fa0b8fb?q=80&w=1000", // Aug
    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1000", // Sep
    "https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?q=80&w=1000", // Oct
    "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=1000", // Nov
    "https://images.unsplash.com/photo-1477601263568-184e1c6344d1?q=80&w=1000", // Dec
  ];

  useEffect(() => {
    const saved = localStorage.getItem('tuf-pro-notes');
    if (saved) setNotes(saved);
  }, []);

  const handleDateClick = (day: Date) => {
    if (!range.start || (range.start && range.end)) {
      setRange({ start: day, end: null });
    } else if (day < range.start) {
      setRange({ start: day, end: null });
    } else {
      setRange({ ...range, end: day });
    }
  };

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentDate), { weekStartsOn: 1 }),
    end: endOfWeek(endOfMonth(currentDate), { weekStartsOn: 1 }),
  });

  return (
    <div className="bg-white shadow-[0_32px_64px_rgba(0,0,0,0.15)] rounded-[2.5rem] overflow-hidden max-w-6xl w-full flex flex-col md:flex-row border border-white/20 backdrop-blur-sm">
      
      {/* SECTION: Hero Visual Anchor [cite: 7, 27] */}
      <div className="md:w-[45%] relative min-h-[400px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img 
            key={currentDate.getMonth()}
            initial={{ scale: 1.2, filter: 'blur(10px)' }}
            animate={{ scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.2 }}
            src={monthImages[currentDate.getMonth()]} 
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/20 to-transparent flex flex-col justify-end p-12 text-white">
          <motion.div initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
            <div className="flex items-center gap-2 mb-2 text-blue-400 font-bold tracking-widest text-xs">
              <Sparkles size={16} /> <span>PREMIUM CALENDAR</span>
            </div>
            <h1 className="text-8xl font-black tracking-tighter leading-none">{format(currentDate, 'yyyy')}</h1>
            <h2 className="text-3xl font-light uppercase tracking-[0.5em] mt-2 opacity-80">{format(currentDate, 'MMMM')}</h2>
          </motion.div>
        </div>
      </div>

      {/* SECTION: Calendar Grid [cite: 3, 25, 28] */}
      <div className="p-12 md:w-[55%] flex flex-col bg-white">
        <div className="flex items-center justify-between mb-12">
            <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="p-4 hover:bg-gray-50 rounded-2xl transition-all border border-transparent hover:border-gray-100"><ChevronLeft size={24}/></button>
            <div className="grid grid-cols-7 gap-8 w-full text-center">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                    <span key={i} className="text-[10px] font-black text-gray-300 tracking-widest">{d}</span>
                ))}
            </div>
            <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-4 hover:bg-gray-50 rounded-2xl transition-all border border-transparent hover:border-gray-100"><ChevronRight size={24}/></button>
        </div>

        {/* FEATURE: Flipping/Slide Animation  */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentDate.getMonth()}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-7 gap-y-6 text-center"
          >
            {days.map((day, i) => {
              const isSelected = (range.start && isSameDay(day, range.start)) || (range.end && isSameDay(day, range.end));
              const inRange = range.start && range.end && isWithinInterval(day, { start: range.start, end: range.end });
              const isCurrentMonth = day.getMonth() === currentDate.getMonth();
              const holiday = HOLIDAYS.find(h => isSameDay(h.date, day));

              return (
                <div key={i} className="relative group">
                  <button
                    onClick={() => handleDateClick(day)}
                    className={`relative z-10 h-12 w-12 flex flex-col items-center justify-center mx-auto text-sm font-bold transition-all duration-300
                      ${!isCurrentMonth ? 'text-gray-200' : 'text-gray-600'}
                      ${isSelected ? 'bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-100' : 'hover:bg-blue-50 hover:text-blue-600 rounded-2xl'}
                      ${inRange && !isSelected ? 'bg-blue-50/80 text-blue-600' : ''}`}
                  >
                    {format(day, 'd')}
                    {/* FEATURE: Holiday Marker  */}
                    {holiday && isCurrentMonth && (
                      <div className={`h-1 w-1 rounded-full mt-0.5 ${isSelected ? 'bg-white' : 'bg-red-400'}`}></div>
                    )}
                  </button>
                  {/* Tooltip for Holiday */}
                  {holiday && isCurrentMonth && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity z-20 whitespace-nowrap">
                        {holiday.name}
                    </span>
                  )}
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* SECTION: Integrated Notes [cite: 30] */}
        <div className="mt-14 pt-10 border-t border-gray-50 relative">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-500"><MessageSquare size={16} /></div>
              <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Monthly Strategy</h3>
            </div>
            <textarea 
                className="w-full bg-gray-50/30 rounded-[1.5rem] p-6 text-sm focus:ring-4 focus:ring-blue-50/50 h-36 outline-none border border-transparent focus:border-blue-100 transition-all text-gray-600 placeholder:text-gray-300 font-medium leading-relaxed"
                placeholder="Click dates to set your range, then plan your month..."
                value={notes}
                onChange={(e) => {
                    setNotes(e.target.value);
                    localStorage.setItem('tuf-pro-notes', e.target.value);
                }}
            />
        </div>
      </div>
    </div>
  );
}