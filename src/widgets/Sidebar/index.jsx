import React from "react";
import { Link } from "react-router-dom";
import './styles.css'

const SideBar = () => {
    return (
        <aside className="sidebar">
            <nav>
                <ul>
                    <li><Link to='/'>Home</Link></li>
                    <li><Link to='units'>Units</Link></li>
                    <li><Link to='factions'>Factions</Link></li>
                    <li><Link to='battle'>Battle-simulator</Link></li>
                </ul>
            </nav>
        </aside>
    )
}

export default SideBar