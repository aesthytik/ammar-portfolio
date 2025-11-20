export default function Portfolio() {
  const videos = [
    {
      title: "Featured Project 1",
      videoId: "VoTIzWi4i5o",
      startTime: 2986, // 49:46 in seconds
      description: "Watch from 49:46",
    },
    {
      title: "Featured Project 2",
      videoId: "vJBfHI1HfOk",
      startTime: 1507, // 25:07 in seconds
      description: "Watch from 25:07",
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-12">
          Portfolio & Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {videos.map((video, index) => (
            <div key={index} className="border-2 border-black dark:border-white p-6">
              <h3 className="text-2xl font-bold text-black dark:text-white mb-4">
                {video.title}
              </h3>
              <div className="aspect-video mb-4">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${video.videoId}?start=${video.startTime}`}
                  title={video.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="border-2 border-black dark:border-white"
                ></iframe>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                {video.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
