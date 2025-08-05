import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'


const NewsBoard = ({Category}) => {

    const [Article, setArticle] = useState([])

    useEffect(()=>{
      const fetchNews =async()=>{
        const apiKey = 'dbe2f96575da4281aaf9969ed0cf1b1d'
        let url = `https://newsapi.org/v2/top-headlines?country=us&category=${Category}&apiKey=${apiKey}`
        let responce = await fetch(url)
        let jsonData =await responce.json()
        let data =await jsonData.articles
        setArticle(data)
        console.log(data);
        
      }
      fetchNews()
    },[Category])
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-gray-700'>
        {
           Article.map((news,index)=>(
             <NewsItem key={index} title={news.title} desc={news.description} image={news.urlToImage} url={news.url}/>
           ))
        }
    </div>
  )
}

export default NewsBoard