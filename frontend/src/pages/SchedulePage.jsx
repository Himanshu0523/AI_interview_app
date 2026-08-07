import React, { useState } from 'react';
import Card from '@/shared/ui/Card';
import Button from '@/shared/ui/Button';
import Badge from '@/shared/ui/Badge';
import Modal from '@/shared/ui/Modal';

const SchedulePage = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const timeSlots = [
    { time: '09:00 AM', available: true, type: 'AI Mock Interview' },
    { time: '10:00 AM', available: false, type: 'Peer Practice' },
    { time: '11:00 AM', available: true, type: 'AI Mock Interview' },
    { time: '02:00 PM', available: true, type: 'Technical Deep Dive' },
    { time: '03:00 PM', available: true, type: 'System Design' },
    { time: '04:00 PM', available: false, type: 'Behavioral Round' },
  ];

  const upcomingSessions = [
    { date: '2024-01-20', time: '10:00 AM', type: 'AI Mock Interview', skill: 'React' },
    { date: '2024-01-22', time: '02:00 PM', type: 'System Design', skill: 'Architecture' },
    { date: '2024-01-25', time: '11:00 AM', type: 'Technical Deep Dive', skill: 'JavaScript' },
  ];

  const handleBook = () => {
    setShowBooking(true);
    setTimeout(() => {
      setShowBooking(false);
      setBookingConfirmed(true);
      setTimeout(() => setBookingConfirmed(false), 3000);
    }, 2000);
  };

  const styles = {
    container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem' },
    header: { marginBottom: '2rem' },
    title: { fontSize: '2.5rem', fontWeight: 800, background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' },
    subtitle: { color: '#a0aec0' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' },
    calendar: { padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1.5rem' },
    slotsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem', marginTop: '1.5rem' },
    slotCard: (available, selected) => ({
      padding: '1rem', textAlign: 'center', borderRadius: '1rem', cursor: available ? 'pointer' : 'not-allowed',
      background: selected ? 'rgba(102,126,234,0.3)' : available ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.02)',
      border: `1px solid ${selected ? '#667eea' : available ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)'}`,
      opacity: available ? 1 : 0.5,
      transition: 'all 0.3s'
    }),
    upcomingCard: { padding: '1rem', marginBottom: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.08)' },
    weekDays: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem', marginBottom: '1rem' },
    dayCard: (isSelected) => ({
      padding: '0.8rem', textAlign: 'center', borderRadius: '0.8rem', cursor: 'pointer',
      background: isSelected ? 'rgba(102,126,234,0.2)' : 'transparent',
      color: isSelected ? '#667eea' : '#a0aec0', fontWeight: isSelected ? 600 : 400,
      border: isSelected ? '1px solid #667eea' : '1px solid transparent'
    }),
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📅 Schedule Interview</h1>
        <p style={styles.subtitle}>Book your mock interview session with AI or peer reviewers</p>
      </div>

      <div style={styles.grid}>
        <div style={styles.calendar}>
          <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>Select Date</h3>
          <div style={styles.weekDays}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
              <div key={i} style={styles.dayCard(i === 2)} onClick={() => {/* select date */}}>
                <div style={{ fontSize: '0.8rem' }}>{day}</div>
                <div style={{ fontSize: '1.2rem' }}>{15 + i}</div>
              </div>
            ))}
          </div>

          <h3 style={{ color: '#e2e8f0', marginTop: '1.5rem', marginBottom: '1rem' }}>Available Slots</h3>
          <div style={styles.slotsGrid}>
            {timeSlots.map((slot, i) => (
              <div key={i} style={styles.slotCard(slot.available, selectedSlot === i)}
                onClick={() => slot.available && setSelectedSlot(i)}>
                <div style={{ color: '#e2e8f0', fontWeight: 600 }}>{slot.time}</div>
                <div style={{ color: '#a0aec0', fontSize: '0.8rem', marginTop: '0.3rem' }}>{slot.type}</div>
                <Badge variant={slot.available ? 'success' : 'danger'} size="small">
                  {slot.available ? 'Available' : 'Booked'}
                </Badge>
              </div>
            ))}
          </div>

          {selectedSlot !== null && (
            <Button variant="primary" size="large" style={{ width: '100%', marginTop: '1.5rem' }} onClick={handleBook}>
              Book Session - {timeSlots[selectedSlot].time}
            </Button>
          )}
        </div>

        <div>
          <h3 style={{ color: '#e2e8f0', marginBottom: '1rem' }}>📋 Upcoming Sessions</h3>
          {upcomingSessions.map((session, i) => (
            <Card key={i} style={styles.upcomingCard} hoverEffect>
              <div>
                <div style={{ color: '#e2e8f0', fontWeight: 600 }}>{session.type}</div>
                <div style={{ color: '#a0aec0', fontSize: '0.9rem' }}>{session.date} at {session.time}</div>
              </div>
              <Badge variant="info">{session.skill}</Badge>
            </Card>
          ))}

          <h3 style={{ color: '#e2e8f0', marginTop: '2rem', marginBottom: '1rem' }}>🎯 Interview Types</h3>
          {[
            { icon: '🤖', title: 'AI Mock Interview', desc: 'Practice with our advanced AI interviewer', duration: '30-60 min' },
            { icon: '👥', title: 'Peer Practice', desc: 'Practice with other developers', duration: '45 min' },
            { icon: '🔧', title: 'Technical Deep Dive', desc: 'In-depth technical assessment', duration: '60 min' },
            { icon: '🏗️', title: 'System Design', desc: 'Architecture and design questions', duration: '45 min' },
          ].map((type, i) => (
            <Card key={i} style={{ ...styles.upcomingCard, cursor: 'pointer' }} hoverEffect>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '2rem' }}>{type.icon}</span>
                <div>
                  <div style={{ color: '#e2e8f0', fontWeight: 600 }}>{type.title}</div>
                  <div style={{ color: '#a0aec0', fontSize: '0.85rem' }}>{type.desc}</div>
                </div>
              </div>
              <Badge>{type.duration}</Badge>
            </Card>
          ))}
        </div>
      </div>

      <Modal isOpen={showBooking} title="Booking Your Session">
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
          <p style={{ color: '#e2e8f0' }}>Confirming your booking...</p>
        </div>
      </Modal>

      {bookingConfirmed && (
        <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 3000, padding: '1rem 1.5rem', background: 'rgba(40,167,69,0.9)', borderRadius: '1rem', color: 'white' }}>
          ✅ Session booked successfully!
        </div>
      )}
    </div>
  );
};

export default SchedulePage;