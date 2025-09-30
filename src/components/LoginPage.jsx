import React from "react";
// import Coder from "../assets/coder.png";
// import Coder from "../assets/coder.png";

function LoginPage({ onLogin }) {
  return (
    <div className="flex flex-col gap-5 items-center mt-20">
      <h1 className="text-4xl font-bold">Student Login Portal</h1>
      <p className="font-2xl font-semibold">
        Sign in to manage your profile, data and updates.
      </p>
      <div className="flex gap-10  mx-auto  bg-blue-100 p-8 rounded-lg w-3/4">
        <div>
          <img
            src="https://media.istockphoto.com/id/1469515656/photo/3d-render-of-alarm-clock-standing-on-book-pile-office-icon-on-sky-blue-background.jpg?s=612x612&w=0&k=20&c=PqxryjRnfDcRH842btTXApBw2CFhmyXM0PTvCkwpMGc="
            alt="Coder"
            className="w-md h-90 object-cover rounded-lg"
          />
        </div>

        <div className=" p-3 rounded-lg text-center">
          <h1 className="text-3xl font-bold">Welcome Back!</h1>

          <form action="login" className="flex flex-col gap-10 mt-8   w-sm">
            <input
              type="text"
              placeholder="Fullname"
              className="bg-white p-4 rounded-md border  border-transparent focus:border-blue-700 focus:outline-none"
              name=""
              id=""
            />

            <input
              type="Password"
              placeholder="1-5 characters"
              className="bg-white p-4 rounded-md border  border-transparent focus:border-blue-700 focus:outline-none"
              name=""
              id=""
            />
          </form>
          <button
            className="bg-blue-950 p-3 px-30 rounded-full mt-10 text-white font-semibold hover:bg-blue-700 cursor-pointer"
            onClick={onLogin}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
