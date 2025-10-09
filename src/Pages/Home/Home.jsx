import React from "react";
import { useLoaderData, Link } from "react-router-dom";
import Banner from "../../Component/Banner/Banner";
import downloadImg from "../../assets/icon-downloads.png";
import ratingImg from "../../assets/icon-ratings.png";
import Container from "../../Component/Container/Container";

const Home = () => {
  const apps = useLoaderData(); 


  const topApps = apps.slice(0, 8);

  return (
    <div>
      <Banner></Banner>

      <Container>
        <div className="flex flex-col items-center gap-6 my-5">
        <div className="text-center my-5">
          <h1 className="text-4xl font-bold">Trending Apps</h1>
          <p className="mt-2">Explore All Trending Apps on the Market developed by us</p>
        </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                   {topApps.map((app) => (
                     <Link
                       to={`/app/${app.id}`}
                       key={app.id}
                       className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1  h-[350px] flex flex-col justify-between"
                     >
                       <div>
                         <div className="w-full h-[220px] overflow-hidden rounded-lg mb-4 bg-gray-200">
                           <img
                             src={app.image}
                             alt={app.title}
                             className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
                           />
                         </div>
                       </div>
       
                        <div>
                          <h3 className="font-semibold text-lg text-gray-900 truncate">
                           {app.title}
                         </h3>
                       <div className="flex justify-between items-center mt-4">
                         
                         <div className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-lg">
                           <img
                             src={downloadImg} 
                             alt="Downloads"
                             className="w-4 h-4"
                           />
                           <span className="text-green-600 font-semibold text-sm">
                             {app.downloads >= 100000000
                               ? `${(app.downloads / 100000000).toFixed(0)}M`
                               : app.downloads.toLocaleString()}
                           </span>
                         </div>
       
                         <div className="flex items-center gap-2 bg-orange-50 px-3 py-1 rounded-lg">
                           <img
                             src={ratingImg} 
                             alt="Rating"
                             className="w-4 h-4"
                           />
                           <span className="text-orange-500 font-semibold text-sm">
                             {app.ratingAvg?.toFixed(1) ?? '0'}
                           </span>
                         </div>
                       </div>
                       </div>
                     </Link>
                   ))}
                 </div>

        <div className="mt-10">
          <Link to="/apps">
            <button className="flex items-center gap-2 bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] text-white px-6 py-2 rounded-2xl shadow-md hover:scale-105 transition cursor-pointer">
              Show All
            </button>
          </Link>
        </div>
      </div>
      </Container>
    </div>
  );
};

export default Home;
