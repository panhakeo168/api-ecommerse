import React from "react";

const About = () => {
  return (
    <div className="max-w-[90%] lg:max-w-3xl m-auto">
      <div className="grid  grid-cols-1 lg:grid-cols-2 mt-10 gap-4">
        <div className="bg-blue-400">
          <img src="./about_us.jpg" alt="" />
        </div>
        <div>
          <h1 className="font-bold text-2xl ">Our story</h1>
          <p className="text-justify">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem iste
            eligendi placeat quae accusantium ad voluptatum esse omnis, eaque
            distinctio.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
