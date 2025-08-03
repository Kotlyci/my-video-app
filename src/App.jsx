import React from 'react';
import DateTime from './components/DateTime';
import DateTimePretty from './components/DateTimePretty';

const DateTimePrettyHOC = DateTimePretty(DateTime);

function App() {
  const videos = [
    { id: 1, title: 'Видео 1', date: '2023-10-24 14:15:10' },
    { id: 2, title: 'Видео 2', date: '2023-10-23 10:00:00' },
    // добавьте свои видео
  ];

  return (
    <div className="App">
      {videos.map(video => (
        <div key={video.id} className="video-block">
          <h3>{video.title}</h3>
          <DateTimePrettyHOC date={video.date} />
        </div>
      ))}
    </div>
  );
}

export default App;