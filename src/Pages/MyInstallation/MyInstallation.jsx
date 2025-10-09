import React, { useEffect, useState } from "react";
import Container from "../../Component/Container/Container";
import { IoMdArrowDropdown } from "react-icons/io";
import { toast } from "react-hot-toast";
import downloadImg from "../../assets/icon-downloads.png";
import ratingImg from "../../assets/icon-ratings.png";
import { Link } from "react-router-dom";

const MyInstallation = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortType, setSortType] = useState("");

  useEffect(() => {
    const storedApps = JSON.parse(localStorage.getItem("installedApps")) || [];
    setInstalledApps(storedApps);
  }, []);

  const handleUninstall = (id) => {
    const updated = installedApps.filter((app) => app.id !== id);
    setInstalledApps(updated);
    localStorage.setItem("installedApps", JSON.stringify(updated));
    toast.success("App uninstalled successfully 🚀");
  };

  const handleSort = (type) => {
    let sortedApps = [...installedApps];
    if (type === "Size") {
      sortedApps.sort((a, b) => a.size - b.size);
    } else if (type === "Name") {
      sortedApps.sort((a, b) => a.title.localeCompare(b.title));
    } else if (type === "Downloads") {
      sortedApps.sort((a, b) => b.downloads - a.downloads);
    }
    setSortType(type);
    setInstalledApps(sortedApps);
  };

  return (
    <Container>
      <div className="py-10 text-center">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
          Your Installed Apps
        </h1>
        <p className="mt-2 text-gray-600">
          Manage and explore all the apps you’ve installed.
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-4">
        <p className="font-semibold text-gray-700">
          Apps Found:
          <span className="text-[#632EE3]">{installedApps.length}</span>
        </p>

        <div className="dropdown dropdown-start">
          <div
            tabIndex={0}
            role="button"
            className="btn flex items-center gap-2 bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] text-white border-none"
          >
            Sort By: {sortType || "Default"} <IoMdArrowDropdown />
          </div>
          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow"
          >
            <li>
              <button onClick={() => handleSort("Size")}>Size</button>
            </li>
            <li>
              <button onClick={() => handleSort("Rating")}>Rating</button>
            </li>
            <li>
              <button onClick={() => handleSort("Downloads")}>Downloads</button>
            </li>
          </ul>
        </div>
      </div>

      {installedApps.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {installedApps.map((app) => (
            <div
              key={app.id}
              className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition transform hover:-translate-y-1 flex flex-col justify-between"
            >
              <img
                src={app.image}
                alt={app.title}
                className="w-full h-[180px] object-cover rounded-lg mb-4"
              />

              <h3 className="font-semibold text-lg text-gray-900 truncate">
                {app.title}
              </h3>

              <div className="flex justify-between items-center mt-3">
                <div className="flex items-center gap-2">
                  <img src={downloadImg} alt="Downloads" className="w-4 h-4" />
                  <span className="text-sm text-gray-600">
                    {app.downloads.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <img src={ratingImg} alt="Rating" className="w-4 h-4" />
                  <span className="text-sm text-gray-600">
                    {app.ratingAvg?.toFixed(1) ?? "N/A"}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleUninstall(app.id)}
                className="mt-4 py-2 w-full bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col justify-center items-center mt-20 gap-4">
          <img
            src="/no-installations.png"
            alt="No Installed Apps"
            className="w-60 h-60 object-contain"
          />
          <p className="text-gray-500 text-lg">No Installed Apps Yet</p>
          <Link
            to="/apps"
            className="bg-gradient-to-tl from-[#632EE3] to-[#9F62F2] text-white px-6 py-2 rounded-2xl mt-2 hover:scale-105 transition"
          >
            Browse Apps
          </Link>
        </div>
      )}
    </Container>
  );
};

export default MyInstallation;

