import React from 'react';
import Garden from '../Garden/Garden';

const Gardeners = ({gardeners}) => {
    
    return (
        <div>
                <div>
                    <h1 className='text-6xl  mt-40'>Featured Gardeners</h1>
                </div>
            <div className='grid grid-cols-3 mt-10 mb-40 gap-20'>
                {
                gardeners.map(g=><Garden key={g._id} g={g}></Garden>)
                }
            </div>
            
        </div>
    );
};

export default Gardeners;