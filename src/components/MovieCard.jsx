import React, { useState } from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';


function MovieCard(props) {

    const [box, setBox] = useState(false)
    const boxOpen = () => { setBox(true) }
    const boxClose = () => { setBox(false) }
    return (
        <div>
            <Card mt-4 style={{ width: '18rem' }}>
                <Card.Img variant="top" src={props.movie.image.medium} />
                <Card.Body>
                    <Card.Title>{props.movie.name}</Card.Title>
                    <Button onClick={boxOpen} variant="primary">View More</Button>
                </Card.Body>
            </Card>


            <Modal show={box} onShow={boxOpen}>
                <Modal.Header onClick={boxClose} closeButton>
                    <img style={{ height: "100px", width: "100px" }} src={props.movie.image.original} alt="" />
                    <Modal.Title>{props.movie.name}</Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <p>{props.movie.summary}</p>
                </Modal.Body>
                <h4>{props.movie.type}</h4>
                <p>{props.movie.language}</p>
                <h1 style={{color:"#FFDF00"}}>{props.movie.rating.average}</h1>

                <Modal.Footer>
                    <Button onClick={boxClose} variant="secondary">Close</Button>
                    <Button on onClick={boxClose} variant="primary">Save changes</Button>
                </Modal.Footer>
            </Modal>



        </div>
    )
}

export default MovieCard