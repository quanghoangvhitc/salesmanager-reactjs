import {
    BrowserRouter as Router,
    Route,Link, Switch
} from 'react-router-dom';
import {DsSanpham} from './Sanpham';
import {CtSanpham} from './CtSanPham';
import logo from '../img/logo.png'
import { useState } from 'react';

export const Header = () => {
    //Đổi màu khi click vào menu
    const [arrMenuActive, setArrMenuActive] = useState([]);
    const MenuSelected = (e) =>{
        arrMenuActive.map(function(item,index){
            item.target.style.color = "white";
        });
        e.target.style.color = "#DBCC8F";
        setArrMenuActive(state=> [...state, e]);
    }
    
    return (
        <Router>
            <div class="header">
                <div class="py-1 bg-black">
                    <div class="container">
                        <div class="row no-gutters d-flex align-items-start align-items-center px-md-0">
                        <div class="col-lg-12 d-block">
                            <div class="row d-flex">
                            <div class="col-md pr-4 d-flex topper align-items-center">
                                <div class="icon mr-2 d-flex justify-content-center align-items-center"><span class="fa fa-envira"></span>
                                </div>
                                <a href="/">Home</a>
                            </div>
                            <div class="col-md pr-4 d-flex topper align-items-center">
                                <div class="icon mr-2 d-flex justify-content-center align-items-center"><span class="icon-facebook"></span>
                                </div>
                                <a href="https://www.facebook.com/LeafAccessories">Facebook</a>
                            </div>
                            <div class="col-md-5 pr-4 d-flex topper align-items-center text-lg-right">
                                <span class="text">Giao hàng từ 3 - 5 ngày &amp; Miễn phí trả hàng</span>
                            </div>
                            </div>
                        </div>
                        </div>
                    </div>
                </div>
                <nav id="navbar_top" class="navbar navbar-expand-sm bg-black navbar-dark">
                <a class="navbar-brand mb-1" href="/">
                    {/* <img width={50} src={logo}/> */}
                    Leaf Accessories
                </a>
            
                <ul class="navbar-nav">
                {/* <li class="nav-item">
                    <Link class="nav-link m-1" style={{color:"white"}} onClick={(e) => MenuSelected(e)} to="/sanpham">PRODUCT</Link>
                </li> */}
                <li class="nav-item">
                    <Link class="nav-link m-1" style={{color:"white"}} onClick={(e) => MenuSelected(e)} to="/sanpham/BOOTS">BOOTS</Link>
                </li>
                <li class="nav-item">
                    <Link class="nav-link m-1" style={{color:"white"}} onClick={(e) => MenuSelected(e)} to="/sanpham/EARRINGS">EARRINGS</Link>
                </li>
                <li class="nav-item">
                    <Link class="nav-link m-1" style={{color:"white"}} onClick={(e) => MenuSelected(e)} to="/sanpham/SOCKS">SOCKS</Link>
                </li>
                </ul>
            </nav>
        </div>
        <Switch>
            <Route path="/sanpham/:mamh" component={DsSanpham} />
            <Route path="/sanpham" component={DsSanpham} />
            <Route path="/chitiet/:masp" component={CtSanpham} />
            <Route path="/chitiet" component={CtSanpham} />
            <Route path="/" component={DsSanpham} />
        </Switch>
      </Router>
    )
}