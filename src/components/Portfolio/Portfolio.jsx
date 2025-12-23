import heroImg from "../../assets/image/avataaars.svg"
import hImg from "../../assets/image/poert1.png"
import fImg from "../../assets/image/port2.png"
import lImg from "../../assets/image/port3.png"


export default function Portfolio() {
    return (

        <>
            <div className="pt-4">
                <div className="text-center pt-4" >
                    <h2 className="text-uppercase mb-3 fs-1 fw-bolder colo">portfolio component</h2>
                    <div className="d-flex align-items-center justify-content-center mb-3">
                        <div className="line me-3 bgs" ></div>
                        <i className="fa-solid fa-star colo"></i>
                        <div className="line ms-3 bgs"></div>
                    </div>
                </div>

                <div className="container pb-4">
                    <div className="row g-4">
                        <div className="image col-md-4">
                            <div className="card position-relative rounded-3 ">
                                <img src={hImg} className=" rounded-3 w-100" alt="..." />
                                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center rounded-3">
                                    <i className="text-white fa-solid fa-plus fa-6x"></i>
                                </div>
                            </div>
                        </div>
                        <div className="image col-md-4">
                            <div className="card position-relative rounded-3 ">
                                <img src={fImg} className=" rounded-3 w-100" alt="..." />
                                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center rounded-3">
                                    <i className="text-white fa-solid fa-plus fa-6x"></i>
                                </div>
                            </div>
                        </div>
                        <div className="image col-md-4">
                            <div className="card position-relative rounded-3 ">
                                <img src={lImg} className=" rounded-3 w-100" alt="..." />
                                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center rounded-3">
                                    <i className="text-white fa-solid fa-plus fa-6x"></i>
                                </div>
                            </div>
                        </div>
                        <div className="image col-md-4">
                            <div className="card position-relative rounded-3 ">
                                <img src={hImg} className=" rounded-3 w-100" alt="..." />
                                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center rounded-3">
                                    <i className="text-white fa-solid fa-plus fa-6x"></i>
                                </div>
                            </div>
                        </div>
                        <div className="image col-md-4">
                            <div className="card position-relative rounded-3 ">
                                <img src={fImg} className=" rounded-3 w-100" alt="..." />
                                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center rounded-3">
                                    <i className="text-white fa-solid fa-plus fa-6x"></i>
                                </div>
                            </div>
                        </div>
                        <div className="image col-md-4">
                            <div className="card position-relative rounded-3 ">
                                <img src={lImg} className=" rounded-3 w-100" alt="..." />
                                <div className="layer position-absolute start-0 w-100 top-0 h-100 d-flex justify-content-center align-items-center rounded-3">
                                    <i className="text-white fa-solid fa-plus fa-6x"></i>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}
