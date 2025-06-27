import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import TopTrandingCard from './TopTrandingCard';
import { Fade } from "react-awesome-reveal";

const TopTranding = () => {

    const [tips,setTips]=useState([])
    const [loading,setLoading]= useState(false)

    useEffect(()=>{
        fetch('https://garden-server-xi.vercel.app/tips')
        .then(res=>res.json())
        .then(data=>{
            setTips(data)
            setLoading(false)
        })
    },[])


    return (
        <div>
            <Fade  direction="up" duration={1000} triggerOnce>

            <h1 className='text-6xl mb-20'>Top tranding tips</h1>
            </Fade>
            <div className='grid lg:grid-cols-3 sm:grid-cols-1 gap-10 mb-60'>

            {
                tips.map(tip=><TopTrandingCard tip={tip}></TopTrandingCard>)
            }
            </div>
            
        </div>
    );
};

export default TopTranding;