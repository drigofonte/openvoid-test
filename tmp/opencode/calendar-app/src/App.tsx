import { useCalendar } from './hooks/useCalendar';
import Header from './components/Header';
import MonthView from './components/MonthView';
import WeekView from './components/WeekView';
import EventModal from './components/EventModal';
import './App.css';

export default function App() {
  const {
    currentDate,
    viewMode,
    setViewMode,
    events,
    selectedEvent,
    isModalOpen,
    modalDate,
    goToPrev,
    goToNext,
    goToToday,
    moveEvent,
    addEvent,
    updateEvent,
    deleteEvent,
    openAddModal,
    openEditModal,
    closeModal,
    weekDays,
  } = useCalendar();

  return (
    <div className="app">
      <Header
        currentDate={currentDate}
        viewMode={viewMode}
        onPrev={goToPrev}
        onNext={goToNext}
        onToday={goToToday}
        onViewChange={setViewMode}
      />

      <main className="app-main">
        {viewMode === 'month' ? (
          <MonthView
            currentDate={currentDate}
            events={events}
            onAddEvent={openAddModal}
            onEditEvent={openEditModal}
            onMoveEvent={moveEvent}
          />
        ) : (
          <WeekView
            weekDays={weekDays}
            events={events}
            onAddEvent={openAddModal}
            onEditEvent={openEditModal}
            onMoveEvent={moveEvent}
          />
        )}
      </main>

      <EventModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={addEvent}
        onUpdate={updateEvent}
        onDelete={deleteEvent}
        editEvent={selectedEvent}
        defaultDate={modalDate}
      />
    </div>
  );
}
