import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const Form = () => {

    const[title, setTitle] = useState("")
    const[author, setAuthor] = useState("")
    const[content, setContent] = useState("")
    const navi = useNavigate()

  return (
    <div className="max-w-md mx-auto mt-24 p-6 bg-white rounded-lg shadow-md ">
      <h2 className="text-2xl font-bold mb-6 text-center">Add a New Blog</h2>
      
      <input 
      onChange={(e) => {

        setTitle(e.target.value)
      }}
      value={title}
        type="text"
        name="title"
        placeholder="Enter your blog's title"
        className="w-full mb-4 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      
      <input
      onChange={(e) => {

        setAuthor(e.target.value)
      }}
      value={author}
        type="text"
        name="author"
        placeholder="Enter your name"
        className="w-full mb-4 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      
      <textarea
       onChange={(e) => {
        setContent(e.target.value)
      }}
      value={content}
        name="content"
        placeholder="Enter your blog's content"
        rows="5"
        className="w-full mb-4 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      ></textarea>
      
      <button className="w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors" onClick={async () => {
        const data = await fetch("http://localhost:8080/newblog", {
            method:"POST",
            headers: {
                'Content-Type':'application/json'
            },
            body : JSON.stringify({
                author: author,
                content: content,
                title: title
            })
        })

        const json = await data.json()
        navi("/home")
        // console.log(json);
      }}>
        Add Blog
      </button>
    </div>
  );
};

export default Form;
