import React from "react";
import "./index.css";
const App = () => {
  return (
    <div className="flex flex-col items-center bg-[#07000e] min-h-lvh justify-center">
      <div className="cards-container grid px-4 py-12 items-center navy9 text-white gap-6 md:justify-center md:content-center md:px-24">
        <div className="person flex flex-col  navy5 rounded-2xl [grid-area:person]">
          <div className="details flex items-center bg-purple text-white gap-4 p-5 rounded-2xl md:flex-col md:items-start md:pr-16">
            <img
              src="/images/image-jeremy.png"
              className="w-14 border-2 rounded-full border-white md:w-10"
              alt="Jeremy Robson"
            />
            <div className="text">
              <p className="text-sm text-gray-400">Report for</p>
              <p className="name text-xl">Jeremy Robson</p>
            </div>
          </div>
          <div className="filter flex gap-4 items-center justify-between p-4 px-6 text-gray-400 md:flex-col md:pr-16 md:items-start md:gap-2 text-sm">
            <button className="daily">Daily</button>
            <button className="weekly active">Weekly</button>
            <button className="monthly">Monthly</button>
          </div>
        </div>
        <div className="work flex flex-col rounded-xl [grid-area:work]">
          <div className="info flex items-center flex-col-reverse navy5 mt-8 rounded-xl justify-between p-4">
            <div className="left flex flex-row justify-between items-center w-full md:flex-col md:items-start md:gap-0 md:pt-2">
              <div className="time font-thin text-xl">32hrs</div>
              <div className="average text-[10px] text-gray-400">
                Last Week - 8hrs
              </div>
            </div>
            <div className="right flex items-center gap-4 justify-between w-full">
              <div className="tag font-semibold text-xs">Work</div>
              <img src="/images/icon-ellipsis.svg" className="w-4" alt="more" />
            </div>
          </div>
        </div>
        <div className="play flex flex-col rounded-xl [grid-area:play]">
          <div className="info flex items-center navy5 mt-8 rounded-xl justify-between p-4 flex-col">
            <div className="flex flex-row-reverse justify-between items-center w-full">
              <img src="/images/icon-ellipsis.svg" className="w-4" alt="more" />
              <div className="tag font-semibold text-xs">Play</div>
            </div>
            <div className="right flex gap-4 items-center w-full justify-between md:flex-col md:items-start md:gap-0 md:pt-2">
              <div className="time font-thin text-xl">10hrs</div>
              <div className="average text-[10px] text-gray-400">
                Last Week - 8hrs
              </div>
            </div>
          </div>
        </div>
        <div className="study flex flex-col rounded-xl [grid-area:study]">
          <div className="info flex items-center navy5 mt-8 rounded-xl justify-between p-4 flex-col">
            <div className="flex flex-row-reverse justify-between items-center w-full">
              <img src="/images/icon-ellipsis.svg" className="w-4" alt="more" />
              <div className="tag font-semibold text-xs">Study</div>
            </div>
            <div className="right flex gap-4 items-center w-full justify-between md:flex-col md:items-start md:gap-0 md:pt-2">
              <div className="time font-thin text-xl">4hrs</div>
              <div className="average text-[10px] text-gray-400">
                Last Week - 7hrs
              </div>
            </div>
          </div>
        </div>
        <div className="exercise flex flex-col rounded-xl [grid-area:exercise]">
          <div className="info flex items-center navy5 mt-8 rounded-xl justify-between p-4 flex-col">
            <div className="flex flex-row-reverse justify-between items-center w-full">
              <img src="/images/icon-ellipsis.svg" className="w-4" alt="more" />
              <div className="tag font-semibold text-xs">Exercise</div>
            </div>
            <div className="right flex gap-4 items-center w-full justify-between md:flex-col md:items-start md:gap-0 md:pt-2">
              <div className="time font-thin text-xl">4hrs</div>
              <div className="average text-[10px] text-gray-400">
                Last Week - 5hrs
              </div>
            </div>
          </div>
        </div>
        <div className="social flex flex-col rounded-xl [grid-area:social]">
          <div className="info flex items-center navy5 mt-8 rounded-xl justify-between p-4 flex-col">
            <div className="flex flex-row-reverse justify-between items-center w-full">
              <img src="/images/icon-ellipsis.svg" className="w-4" alt="more" />
              <div className="tag font-semibold text-xs">Social</div>
            </div>
            <div className="right flex gap-4 items-center w-full justify-between md:flex-col md:items-start md:gap-0 md:pt-2">
              <div className="time font-thin text-xl">5hrs</div>
              <div className="average text-[10px] text-gray-400">
                Last Week - 10hrs
              </div>
            </div>
          </div>
        </div>
        <div className="self-care flex flex-col rounded-xl [grid-area:self]">
          <div className="info flex items-center navy5 mt-8 rounded-xl justify-between p-4 flex-col">
            <div className="flex flex-row-reverse justify-between items-center w-full">
              <img src="/images/icon-ellipsis.svg" className="w-4" alt="more" />
              <div className="tag font-semibold text-xs">Self Care</div>
            </div>
            <div className="right flex gap-4 items-center w-full justify-between md:flex-col md:items-start md:gap-0 md:pt-2">
              <div className="time font-thin text-xl">2hrs</div>
              <div className="average text-[10px] text-gray-400">
                Last Week - 2hrs
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
