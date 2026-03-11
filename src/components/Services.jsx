function Services() {
  return (
    <div className="bg-slate-950 text-white px-10 py-20">

      <h2 className="text-2xl font-bold mb-10">
        WHAT WE DO
      </h2>

      <div className="grid grid-cols-3 gap-6">

        <div className="border border-slate-700 p-6 rounded-xl">
          <h3 className="text-cyan-400 font-bold mb-2">
            Custom Web Design
          </h3>
          <p className="text-gray-400">
            Unique digital identities that convert visitors into customers.
          </p>
        </div>

        <div className="border border-slate-700 p-6 rounded-xl">
          <h3 className="text-cyan-400 font-bold mb-2">
            Scalable Web Apps
          </h3>
          <p className="text-gray-400">
            Internal tools & customer portals built to grow.
          </p>
        </div>

        <div className="border border-slate-700 p-6 rounded-xl">
          <h3 className="text-cyan-400 font-bold mb-2">
            SEO & Optimization
          </h3>
          <p className="text-gray-400">
            Lightning-fast load speeds and top Google rankings.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Services;
