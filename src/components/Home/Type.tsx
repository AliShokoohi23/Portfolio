import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Full-Stack & Mobile Engineer",
          "M.Sc. Computer Networks @ UT",
          "Flutter, React & Django Developer",
          "ASP.NET Core & C# Engineer",
          "Cybersecurity & ML Enthusiast",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 40,
      }}
    />
  );
}

export default Type;
