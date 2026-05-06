import axios from 'axios';
import { React,useState, useEffect } from 'react';
import '../css/sanpham.css';
import loading from '../img/Loading_2.gif'
import {CtSanpham} from './CtSanPham';
import { useHistory } from "react-router-dom";

export const Sanpham = (props) => {
    let history = useHistory();
    const currencyFormat = (num) => {
        return num.toFixed(2).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
    }

    const vndFormat = (num) => {
        return num.toFixed(0).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
    }

    const handleCtSanpham = () => {
        history.push("/chitiet/" + props.data["maSp"]);
    };
    const getImgUrl = (props) => {
        if(props.data["hinhAnh"]){
            return "http://localhost:44445/" + props.data["maMh"]+ "/" +props.data["hinhAnh"];
        }
        else
            return '';
    }
    return (
        <div class="hh-box" onClick={handleCtSanpham}>
            <img class="hh-image" src={getImgUrl(props)} />
            <div class="hh-name">{props.data["tenSp"]}</div>
            <div class="hh-price">{vndFormat(props.data["gia"])} vnđ</div>
        </div>
    )
}

export const DsSanpham = (props) => {
    const SanphamAPI = 'http://localhost:44445/api/SanPham';

    const [dataSanPham, setDataSanPham] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    let url = "";
    if(props.match)
        url = props.match.params.mamh;

    const GetData = () => {
        let apiUrl = SanphamAPI + ((url) ? "?mamh=" + url : "");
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
    }, [url]);

    return(
        <div class="text-center">
            {isLoading ? (
                <img src={loading} />
            ) : (
                    <div>
                        {dataSanPham.map(sp => (
                            <Sanpham data={sp} />
                        ))}
                    </div>

                )}
        </div>
    )
}