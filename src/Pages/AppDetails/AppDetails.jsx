import React, { useState } from 'react'
import { useLoaderData, useParams, useNavigate } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { toast } from 'react-hot-toast'
import Container from '../../Component/Container/Container'
import downloadImg from '../../assets/icon-downloads.png'
import ratingImg from '../../assets/icon-ratings.png'
import reviewImg from '../../assets/icon-review.png'
import AppNotFound from '../AppNotFound/AppNotFound'

const AppDetails = () => {
  const apps = useLoaderData()
  const { id } = useParams()
  const app = apps.find((a) => a.id === parseInt(id))
  const [installed, setInstalled] = useState(false)
  const navigate = useNavigate()

  if (!app) {
    return <AppNotFound />
  }

  const handleInstall = () => {
    setInstalled(true)

    const storedApps = JSON.parse(localStorage.getItem('installedApps')) || []

    const alreadyInstalled = storedApps.some((a) => a.id === app.id)
    if (alreadyInstalled) {
      toast.error(`${app.title} is already installed!`)
      return
    }

    storedApps.push(app)
    localStorage.setItem('installedApps', JSON.stringify(storedApps))

    toast.success(`${app.title} installed successfully!`)
    setTimeout(() => navigate('/installation'), 1000)
  }

  return (
    <Container>
      <div className="py-10 space-y-10">
        <div className="flex flex-col items-center md:flex-row gap-15">
          <div className="w-full max-w-xs sm:max-w-[250px]">
            <img
              src={app.image}
              alt={app.title}
              className="w-full h-auto p-4 sm:p-10 shadow rounded-xl object-contain"
            />
          </div>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6  p-6">
            <div className="flex-1">
              <h1 className="text-3xl font-bold">{app.title}</h1>
              <p className="text-gray-600 font-medium">
                Developed by: {app.companyName}
              </p>
              <hr className="mt-4 mb-2 border-gray-300" />

              <div className="flex flex-wrap gap-15 text-sm">
                <span className="flex flex-col items-center gap-2  px-3 ">
                  <img src={downloadImg} alt="" />
                  <p className="font-bold">Downloads</p>
                  <p className="text-2xl font-bold">
                    {' '}
                    {app.downloads >= 1000000
                      ? `${(app.downloads / 1000000000).toFixed(0)}M`
                      : app.downloads.toLocaleString()}
                  </p>
                </span>
                <span className="flex flex-col items-center gap-2  px-3  ">
                  <img src={ratingImg} alt="" />
                  <p className="font-bold">Rating</p>
                  <p className="text-2xl font-bold">
                    {app.ratingAvg.toFixed(1)}
                  </p>
                </span>

                <span className="flex flex-col items-center gap-2  px-3  ">
                  <img src={reviewImg} alt="" />
                  <p className="font-bold">Review</p>
                  <p className="text-2xl font-bold"> {app.reviews}</p>
                </span>
              </div>

              <button
                onClick={handleInstall}
                disabled={installed}
                className={`mt-2 px-6 py-2 rounded-2xl font-semibold text-white shadow-md transition ${
                  installed
                    ? 'bg-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] hover:scale-105'
                }`}
              >
                {installed ? 'Installed' : `Install (${app.size} MB)`}
              </button>
            </div>
          </div>
        </div>

        <hr className=" border-gray-300" />

        <div>
          <h2 className="text-2xl font-bold mb-4">Ratings</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart
              data={[...app.ratings].reverse()}
              layout="vertical"
              margin={{ top: 10, right: 30, left: 30, bottom: 10 }}
            >
              <XAxis type="number" dataKey="count" />
              <YAxis
                type="category"
                dataKey="name"
                width={60}
                tick={{ fill: '#555', fontSize: 14, fontWeight: 600 }}
              />
              <Tooltip />
              <Bar dataKey="count" fill="#FF8811" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className='p-2'>
          <h2 className="text-2xl font-bold mb-4">About {app.title}</h2>
          <div className="text-gray-700 leading-relaxed space-y-5">
            <p>
              This focus app takes the proven Pomodoro technique and makes it
              even more practical for modern lifestyles. Instead of just setting
              a timer, it builds a complete environment for deep work,
              minimizing distractions and maximizing concentration. Users can
              create custom work and break intervals, track how many sessions
              they complete each day, and review detailed statistics about their
              focus habits over time. The design is minimal and calming,
              reducing cognitive load so you can focus entirely on the task at
              hand. Notifications gently let you know when to pause and when to
              resume, helping you maintain a healthy rhythm between work and
              rest.
            </p>

            <p>
              A unique feature of this app is the integration of task lists with
              timers. You can assign each task to a specific Pomodoro session,
              making your schedule more structured. The built-in analytics show
              not only how much time you’ve worked but also which tasks consumed
              the most energy. This allows you to reflect on your efficiency and
              adjust your workflow accordingly. The app also includes optional
              background sounds such as white noise, nature sounds, or
              instrumental music to create a distraction-free atmosphere.
            </p>

            <p>
              For people who struggle with procrastination, the app provides
              motivational streaks and achievements. Completing multiple
              Pomodoro sessions unlocks milestones, giving a sense of
              accomplishment. This gamified approach makes focusing more
              engaging and less like a chore. Whether you’re studying for exams,
              coding, writing, or handling office work, the app adapts to your
              routine. By combining focus tracking, task management, and
              motivational tools, this Pomodoro app ensures that you not only
              work harder but also smarter. It is a personal trainer for your
              brain, keeping you disciplined, refreshed, and productive
              throughout the day.
            </p>
          </div>
        </div>
      </div>
    </Container>
  )
}

export default AppDetails
