import React from 'react'



const NewsItem = ({title,desc,image,url}) => {
  return (
    <div className="gap-6 p-6">
  
  <div className="bg-gray-600 shadow-md rounded-lg p-4">
    <img src={image} alt="Product 1" className="w-full h-40 object-cover rounded-md mb-4"/>
    <h2 className="text-lg text-white font-semibold mb-2">{title.slice(0,50)}</h2>
    <p className="text-white">{desc ? desc.slice(0,90) : ' Discover the latest updates on global events, technology breakthroughs, and lifestyle tips. Stay informed with our curated news highlights.'}</p>
  <a href={url}> <button className="bg-gray-800 my-3 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-300">
  Read More
</button></a>

  </div>
  </div>
  )
}

export default NewsItem