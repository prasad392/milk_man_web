import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Productcard({proImg,proName,proCost}) {
  return (
    <Card style={{ width: '11rem' }}>
      <Card.Img 
      variant="top" 
      src={proImg} 
      style={{width:'100%',padding:'5px',borderRadius:'12px'}} 
      />
      <Card.Body>
        <Card.Title style={{textAlign:'center',fontSize:'16px',height:'50px'}}>{proName}</Card.Title>
        <Card.Title style={{textAlign:'center',fontSize:'16px',textAlign:'left'}}>{proCost}</Card.Title>
        <Button style={{width:'100%',height:'35px',fontWeight:600,textAlign:'center'}}>Add</Button>
      </Card.Body>
    </Card>
  );
}

export default Productcard;

