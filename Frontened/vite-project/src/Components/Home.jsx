import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate()

  useEffect(() => {
    const getData = async () => {
      const data = await fetch("http://localhost:8080/blogs");
      const json = await data.json();
      setBlogs(json);
    };
    getData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-10 text-blue-700">Latest Blogs</h1>

      <div className="flex flex-col items-center gap-6">
        {blogs && blogs.map((item, index) => (
          <div
            key={index}
            className="bg-white w-full max-w-2xl p-6 rounded-lg shadow-lg hover:shadow-xl transition duration-200"
          >

            <div>
                 <h2 className="text-2xl font-semibold text-gray-800 mb-2">{item.title}</h2>
            <p className="text-gray-600 mb-4">{item.content}</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>✍️ {item.author}</span>
              <span>📅 {item.date}</span>
            </div>
            </div>
            <div onClick={async () => {
                const data = await fetch(`http://localhost:8080/delete/${item.id}`, {
                    method:"DELETE"
                })
               const json = await data.json()
               console.log(json)
               setBlogs(json)
            }} 
            className='cursor-pointer flex items-center'>
                🚮
            </div>
           
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
