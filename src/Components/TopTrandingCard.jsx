import React from 'react';


const TopTrandingCard = ({tip}) => {

   
//     {
//     "_id"=68582d0a04b3bf916cb7fa26",
//     "title"=Fertilize Wisely",
//     "description"=Don’t over-fertilize; follow instructions on the pack.",
//     "image"=https://i.ibb.co/b5mKGqkh/james-baltz-ch1k-Oh-A5-XM-unsplash.jpg",
//     "likes": 130,
//     "status"=active"
//   },




    return (
        <div >
            <div className='flex gap-5 border-2 p-3'>
                <div>
                    <img className='w-[350px] h-[150px] object-cover rounded-3xl' src={tip.image}/>
                </div>
                <div>
                    <h1 className='font-semibold text-2xl mb-3'>{tip.title}</h1>
                    <h1>{tip.description}</h1>
                </div>
            </div>
        </div>
    );
};

export default TopTrandingCard;