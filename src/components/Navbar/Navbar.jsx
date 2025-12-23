import React from 'react'
import { Link, NavLink } from 'react-router'

export default function Navbar() {
    return (

        <>
            <nav className="navbar navbar-expand-lg fixed-top">
                <div className="container px-5">
                    <Link className="navbar-brand fs-1 fw-bold text-white" to="/home">Start Framework</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0 fs-6 fw-bold  gap-3">
                            <li className="nav-item">
                                <NavLink className="nav-link text-white" to="/about">ABOUT</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link text-white" to="/portfolio">PORTFOLIO</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link text-white" to="/contact">CONTACT</NavLink>
                            </li>

                        </ul>

                    </div>
                </div>
            </nav>
        </>
    )
}
