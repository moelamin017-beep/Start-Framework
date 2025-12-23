import notfoundImg from "../../assets/image/undraw_not-found_6bgl.svg"
export default function Notfound() {
    return (
        <>
            <div className='vh-100 d-flex flex-column fs-1 gap-10 justify-content-center align-items-center'>
                <img src={notfoundImg} alt="" />
                <p>404 Page Not Found!</p>
            </div>
        </>
    )
}