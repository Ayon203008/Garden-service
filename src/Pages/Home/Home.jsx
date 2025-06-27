import React from 'react';
import Banner from '../../Components/Banner';
import Teams from '../../Components/Teams';
import OurServies from '../../Components/OurServices';
import { useLoaderData } from 'react-router';
import Gardeners from '../Garderners/Gardeners';
import TopTranding from '../../Components/TopTranding';
import GardernPress from '../../GardenPress/GardernPress';

const Home = () => {

    const gardeners = useLoaderData()

    return (
        <div>
            <Banner></Banner>
            <Gardeners gardeners={gardeners}></Gardeners>
            <TopTranding></TopTranding>
            <GardernPress></GardernPress>
            <OurServies></OurServies>
            <Teams></Teams>
        </div>
    );
};

export default Home;