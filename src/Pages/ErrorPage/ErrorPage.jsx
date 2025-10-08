import React from 'react'
import errorImage from '../../assets/error-404.png'
import { useNavigate } from 'react-router'

const ErrorPage = () => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col justify-center items-center gap-6 mt-20">
      <div>
        <img
          className="error-image items-center"
          src={errorImage}
          alt="Error 404"
        />
      </div>

      <div>
        <h2 className="text-3xl font-bold text-center">Oops! Page Not Found</h2>
        <p className="text-center mt-4">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <div className="text-center mt-6">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] text-white rounded-2xl hover:bg-gradient-to-br"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  )
}

export default ErrorPage
