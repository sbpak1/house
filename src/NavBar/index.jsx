import 'bootstrap/dist/css/bootstrap.min.css'
import { Container, Nav, Navbar, } from 'react-bootstrap'
import './NavBar.css'
import { useNavigate } from 'react-router-dom';

function NavBar() {

  const navigate = useNavigate();

  return (
    <>
    <div className='App'>
      <Navbar bg="dark" data-bs-theme="dark">
          <Container>
           <Navbar.Brand>ShoeShop</Navbar.Brand>
            <Nav className="me-auto">
              <Nav.Link onClick={() => { navigate('/') }}>main</Nav.Link>              
              <Nav.Link onClick={() => { navigate('/') }}>로그인</Nav.Link>
              <Nav.Link onClick={() => { navigate('/') }}>회원가입</Nav.Link>
              </Nav>
          </Container>
        </Navbar>
    </div>
    </>
  )

}

export default NavBar;