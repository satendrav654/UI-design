import React from 'react'
import Section1 from './components/page1/Section1'
import Page2 from './components/page2/Page2'

const App = () => {
  const users =[
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500',
      intro: '',
      color:'indigo',
      tag:'Satified'

    },
    {
       img:'https://images.unsplash.com/photo-1587614382231-d1590f0039e7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fHVzaW5nJTIwY29tcHV0ZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
      intro: '',
      color:'olive',
      tag:'Underserved'
    },
    {
       img:'https://plus.unsplash.com/premium_photo-1661749342073-a28c018a2929?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OTh8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWxzfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
      intro: '',
      color:'gold',
      tag:'Underbanked'
    },
    {
       img:'https://plus.unsplash.com/premium_photo-1673797037288-12a51dfc5dbc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTExfHx1c2luZyUyMGNvbXB1dGVyfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
      intro: '',
      color:'gray',
      tag:'Undermarked'
    },
    {
       img:'https://images.unsplash.com/photo-1661955556647-83b95b08f1e3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=500',
      intro: '',
      color:'brown',
      tag:'wonderfull'
    }

  ]
  return (
    <div>
     <Section1 users ={users}/>
     <Page2/>
    </div>
  )
}

export default App
