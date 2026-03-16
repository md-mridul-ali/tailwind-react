import React from 'react';

const Link = ({route}) => {
    return (
            <li className='lg:mr-8 pr-4 pl-4 hover:bg-blue-300 rounded-xl'><a href={route.path}>{route.name}</a></li>
    );
};

export default Link;