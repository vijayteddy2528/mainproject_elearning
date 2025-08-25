import React, { useState } from 'react';
import CourseCard from '../coursecard/CourseCard';
import { courses } from '../coursedata/CourseData';

function CourseList() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="course-list-container">
      <input
        type="text"
        placeholder="Search courses..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-box"
      />

      <div className="course-list">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))
        ) : (
          <p>No matching courses found.</p>
        )}
      </div>
    </section>
  );
}

export default CourseList;
