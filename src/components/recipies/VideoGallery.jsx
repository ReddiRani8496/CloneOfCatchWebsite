import React from "react";

const VideoGallery = () => {
  const videos = [
    {
      title: "Paneer Makhani | Makhni Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Paneer-Makhani.jpg",
    },
    {
      title: "Shahi Paneer | Makhni Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Shahi-Paneer.jpg",
    },
    {
      title: "Matar Paneer | Makhni Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Matar-Paneer.jpg",
    },
    {
      title: "Paneer Lababdar | Makhni Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Lasooni-Palak.jpg",
    },
    {
      title: "Palak Paneer | Palak Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Paneer-Makhani.jpg",
    },
    {
      title: "Paneer Makhani | Makhni Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Paneer-Makhani.jpg",
    },
    {
      title: "Shahi Paneer | Makhni Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Paneer-Makhani.jpg",
    },
    {
      title: "Matar Paneer | Makhni Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Paneer-Makhani.jpg",
    },
    {
      title: "Paneer Lababdar | Makhni Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Paneer-Makhani.jpg",
    },
    {
      title: "Palak Paneer | Palak Gravy",
      date: "30-Aug-2024",
      image: "/assets/recipies/youtube/Paneer-Makhani.jpg",
    },
  ];

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4">
      <div className="flex-1">
        <div className="relative w-full h-96 bg-gray-200 rounded-lg overflow-hidden">
          <iframe
            className="absolute w-full h-full"
            src="https://www.youtube.com/embed/tNvCdMlEJkc?autoplay=1"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; cclipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      <div className="w-full md:w-1/3 max-h-96">
        <ul className="space-y-4">
          {videos.map((video, index) => (
            <li
              key={index}
              className="flex items-center gap-4 p-2 bg-white shadow-md rounded-lg hover:bg-gray-100 transition"
            >
              <div className="w-16 h-16 bg-gray-300 rounded-lg flex-shrink-0">
                <img src={video.image} className="w-16 h-16" />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-800">
                  {video.title}
                </h3>
                <p className="text-xs text-gray-500">{video.date}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default VideoGallery;
