import React, { useState } from 'react'

export default function Contact() {

  const [showName, setShowName] = useState(false)
  const [showAge, setShowAge] = useState(false)
  const [showEmail, setShowEmail] = useState(false)
  const [showPassword, setShowPassword] = useState(false)


  return (
    <>

      <div className="container py-5">
        <div className="row d-flex flex-column justify-content-center align-items-center">
          <div className="col-md-6 ">
            <form >

              <div data-mdb-input-init className="form-outline mb-4">
                {showName && <label className="form-label colorA" for="form2Example2">userName :</label>}
                <input onChange={() => { setShowName(true) }} onBlur={() => { setShowName(false) }} type='text' id="form2Example2" className="form-control" placeholder='userName' />
              </div>

              <div data-mdb-input-init className="form-outline mb-4">
                {showAge && <label className="form-label colorA" for="form2Example2">userAge :</label>}
                <input onChange={() => { setShowAge(true) }} onBlur={() => { setShowAge(false) }} type="number" id="form2Example2" className="form-control" placeholder='userAge' />
              </div>

              <div data-mdb-input-init className="form-outline mb-4">
                {showEmail && <label className="form-label colorA" for="form2Example2">userEmail :</label>}
                <input onChange={() => { setShowEmail(true) }} onBlur={() => { setShowEmail(false) }} type="email" id="form2Example2" className="form-control" placeholder='userEmail' />
              </div>

              <div data-mdb-input-init className="form-outline mb-4">
                {showPassword && <label className="form-label colorA" for="form2Example2">userPassword :</label>}
                <input onChange={() => { setShowPassword(true) }} onBlur={() => { setShowPassword(false) }} type="password" id="form2Example2" className="form-control" placeholder='userPassword' />
              </div>


              <button data-mdb-ripple-init type="button" className="btn btn-primary btn-block mb-4 px-2">send Message</button>


            </form>
          </div>
        </div>
      </div>

    </>
  )
}
