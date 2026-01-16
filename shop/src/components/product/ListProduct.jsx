import './index.css';
import { Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import AddtcButton from './buttons/AddtcButton';
import { API_URL } from '../../config';
import { SITE_URL } from '../../config';



const ListProduct = ({ product }) => {

  const modifiedApiUrl = API_URL.endsWith('/') ? API_URL.slice(0, -1) : API_URL;

  const product_image = modifiedApiUrl + product.imageUrl
  
  console.log('MEDIA URL:', product_image);

  return (
    <>
      <Card key={product.id} className='box-element-product' style={{color: '#000'}}>
	<Card.Img className='product-img mb-3' variant='top' src={product_image} alt={ product.title } style={{width: '100%', height: '396px'}}/>
	<Card.Body>
          <Card.Title>{product.title}, by {product.author}</Card.Title>
          <Card.Text>
            ${product.price}
          </Card.Text>
          <Button variant='secondary' style={{ borderRadius: '6px' }}>
            <Link to={`/store/${product.id}`} style={{textDecoration: 'none', color:'inherit'}}>
              view
            </Link>
          </Button>
          <AddtcButton product={product} />
        </Card.Body>
      </Card>
    </>
  )
}


export default ListProduct;

