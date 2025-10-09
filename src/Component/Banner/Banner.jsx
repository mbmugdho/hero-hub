import React from 'react'
import Container from '../Container/Container'
import googlePlay from '../../assets/google.png'
import appleStore from '../../assets/apple.png'
import bannerImg from '../../assets/hero.png'

const Banner = () => {
  return (
    <div>
      <Container>
        <div className="flex flex-col text-center items-center gap-6 mt-20">
          <div>
            <p className="font-bold text-5xl">We Build</p>
            <p className="font-bold text-5xl">
              {' '}
              <span className="font-black text-6xl bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                Productive
              </span>{' '}
              Apps{' '}
            </p>
            <p className="mt-2">
              At{' '}
              <span className="font-bold bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
                HERO HUB
              </span>
              , we craft innovative apps designed to make everyday life simpler,
              smarter, and more exciting. <br /> Our goal is to turn your ideas
              into digital experiences that truly make an impact.
            </p>
          </div>
          <div className="flex justify-center gap-4">
            <a
              href="https://play.google.com/store/games?hl=en"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl rounded-2xl hover:scale-105 transition"
            >
              <img className="w-10 h-10" src={googlePlay} alt="Google Play" />{' '}
              Google Play
            </a>

            <a
              href="https://www.apple.com/app-store/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl rounded-2xl hover:scale-105 transition"
            >
              <img className="w-10 h-10" src={appleStore} alt="Apple Store" />{' '}
              Apple Store
            </a>
          </div>

          <div className=" mt-10">
            <img src={bannerImg} alt="" />
          </div>
        </div>
      </Container>
      <div className="bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 py-6">
            <h2>Trusted by Millions, Built for You</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 pb-10">
            <div className="p-6 md:p-8 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 bg-white/10 rounded-xl">
              <p className="mt-2 text-sm sm:text-base md:text-lg">
                Total Downloads
              </p>
              <p className="text-2xl sm:text-3xl md:text-5xl font-extrabold">
                29.6M
              </p>
              <p className="mt-2 text-xs sm:text-sm md:text-lg">
                21% more than last month
              </p>
            </div>

            <div className="p-6 md:p-8 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 bg-white/10 rounded-xl">
              <p className="mt-2 text-sm sm:text-base md:text-lg">
                Total Reviews
              </p>
              <p className="text-2xl sm:text-3xl md:text-5xl font-extrabold">
                906K
              </p>
              <p className="mt-2 text-xs sm:text-sm md:text-lg">
                46% more than last month
              </p>
            </div>

            <div className="p-6 md:p-8 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 bg-white/10 rounded-xl">
              <p className="mt-2 text-sm sm:text-base md:text-lg">
                Active Apps
              </p>
              <p className="text-2xl sm:text-3xl md:text-5xl font-extrabold">
                132+
              </p>
              <p className="mt-2 text-xs sm:text-sm md:text-lg">
                31 more will Launch
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Banner
