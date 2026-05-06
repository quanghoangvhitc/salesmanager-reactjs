import axios from 'axios';
import { React,useState, useEffect } from 'react';
import loading from '../img/Loading_2.gif'

export const CtSanpham = (props) => {
    const SanphamAPI = 'http://localhost:44445/api/SanPham';

    const [dataSanPham, setDataSanPham] = useState({});
    const [isLoading, setIsLoading] = useState(true);

    let masp="";
    if(props.match)
        masp = props.match.params.masp;

    const GetData = () => {
        let apiUrl = SanphamAPI + ((masp) ? "/" + masp : "");
        axios.get(apiUrl)
            .then(response => {
                setDataSanPham(response.data.data);
                setIsLoading(false);
            })
            .catch(err => {
                console.log(`Lỗi ${err}`);
            });
    };

    useEffect(() => {
        setIsLoading(true);
        GetData();
    }, [masp]);

    const getImgUrl = (props) => {
        if(props.color[0].hinhAnh){
            return "http://localhost:44445/" + props.maMh+ "/" +props.color[0].hinhAnh;
        }
        else
            return '';
    }

    const getColorImgUrl = (d, c) => {
        if(c.hinhAnh){
            return "http://localhost:44445/" + d.maMh+ "/" +c.hinhAnh;
        }
        else
            return '';
    }

    const genSizeCode = (s) => {
        if(s.length > 0){
            return(
                s.map(v=>(
                    <div class="ct-box-size mr-1 text-center" href="#"
                        style={{width:"25px",height:"25px",border: "1px solid lightgray"}}>
                        {v}
                    </div>
                ))
            )
        }
    }

    const changeColorHandle= (e,d,c) => {
        e.preventDefault();

        let imgUrl = getColorImgUrl(d,c);
        document.getElementById("ct-img-main").src = imgUrl;
        document.getElementById("ct-a-img-main").href = imgUrl;
    }

    const currencyFormat = (num) => {
        return num.toFixed(2).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
    }

    const vndFormat = (num) => {
        return num.toFixed(0).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
    }
    
    return(
        <div class="text-center">
            {isLoading ? (
                <img src={loading} />
            ) : (
                    <div class="container mt-3">
                        <div class="row">
                            {dataSanPham.color ? (
                                <div class="col-lg-6 mb-5 fadeInUp ftco-animated">
                                    <a href={getImgUrl(dataSanPham)} id="ct-a-img-main" class="image-popup prod-img-bg">
                                        <img src={getImgUrl(dataSanPham)}
                                            class="img-fluid rounded" id="ct-img-main" alt="Colorlib Template"/>
                                    </a>
                                </div>
                            ) : (<div></div>)}
                            <div class="ct-box-info col-lg-6 product-details pl-md-5 fadeInUp ftco-animated">
                                <h3 class="text-left">{dataSanPham.tenSp}</h3>
                                <div class="row ml-0">
                                    Màu: &nbsp;
                                    {dataSanPham.color.map(c=>(
                                        <a class="ct-box-color mr-1 rounded-circle" href="#"
                                            onClick={(e)=>changeColorHandle(e,dataSanPham,c)}
                                            style={{backgroundColor:c.colorCode,width:"25px",height:"25px",border: "1px solid lightgray"}}>
                                        </a>
                                    ))}
                                </div>
                                <div class="row ml-0 mt-2">
                                    Size: &nbsp;
                                    {genSizeCode(dataSanPham.size)}
                                </div>

                                <br/>
                                <div class="text-left">Giá: {vndFormat(dataSanPham.gia)} vnđ</div>
                                <h4>Mô tả</h4>
                            </div>
                        </div>
                    </div>
                )}
        </div>
    )
};