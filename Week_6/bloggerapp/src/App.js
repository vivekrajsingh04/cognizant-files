import React from 'react';
import './App.css';

export const books = [
  { id: 101, bname: 'Master React', price: 670 },
  { id: 102, bname: 'Deep Dive into Angular 11', price: 800 },
  { id: 103, bname: 'Mongo Essentials', price: 450 }
];

export const blogs = [
  { id: 201, name: 'React Learning', author: 'Stephen Biz', desc: 'Welcome to learning React!' },
  { id: 202, name: 'Installation', author: 'Schewzdenier', desc: 'You can install React from npm.' }
];

export const courses = [
  { id: 301, name: 'Angular', date: '4/5/2021' },
  { id: 302, name: 'React', date: '6/3/2021' }
];

function App() {
  const bookdet = (
    <ul>
      {books.map((book) => (
        <div key={book.id}>
          <h3>{book.bname}</h3>
          <h4>{book.price}</h4>
        </div>
      ))}
    </ul>
  );

  const content = (
    <div>
      {blogs.map((blog) => (
        <div key={blog.id}>
          <h2>{blog.name}</h2>
          <p><strong>{blog.author}</strong></p>
          <p>{blog.desc}</p>
        </div>
      ))}
    </div>
  );

  const coursedet = (
    <div>
      {courses.map((course) => (
        <div key={course.id}>
          <h2>{course.name}</h2>
          <p>{course.date}</p>
        </div>
      ))}
    </div>
  );

  return (
    <div>
      <div className="container">
        <div className="mystyle1">
          <h1>Course Details</h1>
          {coursedet}
        </div>
        <div className="st2">
          <h1>Book Details</h1>
          {bookdet}
        </div>
        <div className="v1">
          <h1>Blog Details</h1>
          {content}
        </div>
      </div>
    </div>
  );
}

export default App;