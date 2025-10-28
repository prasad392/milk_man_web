import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Customcards({foodImg,foodName}) {
  return (
    <Card style={{ width: '11rem' }}>
      <Card.Img 
      variant="top" 
      src={foodImg} 
      style={{width:'100%'}} 
      />
      <Card.Body>
        <Card.Title style={{textAlign:'center',fontSize:'16px'}}>{foodName}</Card.Title>
      </Card.Body>
    </Card>
  );
}

export default Customcards;

