import React from 'react';
import CourseList from '../courselist/CourseList';

function Home() {
  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>Available Courses</h2>
      <CourseList />
    </div>
  );
}

export default Home;
