import React, { useEffect } from 'react'

function RefrshHandler({ setIsAuthenticated }) {
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsAuthenticated(true);
        }
    }, [setIsAuthenticated])
    return (
        <div></div>
    )
}

export default RefrshHandler;
