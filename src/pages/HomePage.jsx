import React, { useEffect, useState } from 'react'
import NavBar from '../components/NavBar'
import MovieCard from '../components/MovieCard'
import axios from 'axios'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


function HomePage() {

const [show,setShow]=useState([])

useEffect(()=>{

axios('https://api.tvmaze.com/shows')
  .then(response => setShow(response.data))
 
},[])







  return (
    <>
    <NavBar/>


     <Container>
      <Row>
         {show.map((item,index)=>{ 
            return  <Col key={index}><MovieCard movie={item} /></Col>
          } )}
       
      </Row>
    </Container>


    
    </>
  )
}

export default HomePage