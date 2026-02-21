import React, {useState} from 'react';

const Navbar = () => {
    const [isSignedIn, setIsSignedIn] = useState(false);
    return (
        <div>
            <button className={"rounded rounded-xl outline-1 p-2 m-2 hover:bg-blue-300 "} onClick={isSignedIn}>SignIn</button>

        </div>
    );
};

export default Navbar;
