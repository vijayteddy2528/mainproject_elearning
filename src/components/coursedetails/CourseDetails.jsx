import React from 'react';
import { useParams } from 'react-router-dom';
import { courses } from '../coursedata/CourseData';

function CourseDetail() {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));

  if (!course) return <p>Course not found.</p>;

  return (
    <div className="course-detail">
      <h2>{course.title}</h2>
      <img src={course.image} alt={course.title} style={{ width: '100%', maxWidth: '600px' }} />
      <p>{course.description}</p>
      <button>Enroll Now</button>
    </div>
  );
}

export default CourseDetail;
