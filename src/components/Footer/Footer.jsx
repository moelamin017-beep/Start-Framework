import React from 'react'

export default function Footer() {
  return (
    <>
      {/* <div className="footer bg-danger">
        <div className="card-group  bg-danger">
          <div className="card">
            <div className="card-body text-center">
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>
          </div>
          <div className="card text-white">
            <div className="card-body text-center">
              <h3>AROUND THE WEB</h3>
              <div className="icons">
                <i className="fa-brands fa-facebook mx-1 icon"></i>
                <i className="fa-brands fa-twitter mx-1 icon"></i>
                <i className="fa-brands fa-linkedin-in mx-1 icon"></i>
                <i className="fa-solid fa-globe mx-1 icon"></i>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-body text-center">
              <h3>ABOUT FREELANCER</h3>
              <p> Freelance is a free to use, licensed Bootstrap theme created by Route </p>
            </div>
          </div>
        </div>
      </div> */}


      <footer className="bgs text-center text-lg-start">
        <div className="container py-5 text-white">
          <div className="row py-5">
            <div className="col-md-4">
              <div className="card-body text-center">
                <h3>LOCATION</h3>
                <p>2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card-body text-center">
                <h3>AROUND THE WEB</h3>
                <div className="icons mx-2">
                  <i className="fa-brands fa-facebook mx-1 icon"></i>
                  <i className="fa-brands fa-twitter mx-1 icon"></i>
                  <i className="fa-brands fa-linkedin-in mx-1 icon"></i>
                  <i className="fa-solid fa-globe mx-1 icon"></i>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card-body text-center">
                <h3>ABOUT FREELANCER</h3>
                <p> Freelance is a free to use, licensed Bootstrap theme created by Route </p>
              </div>
            </div>

          </div>
        </div>

        <div className=" bg-dark  text-center p-3">
          <a className="text-white text-decoration-none" href="">Copyright © Your Website 2021</a>
        </div>
      </footer>
    </>
  )
}
