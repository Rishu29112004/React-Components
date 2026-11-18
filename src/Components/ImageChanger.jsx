import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const Data = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=60",
    name: "Sports Car",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=800&q=60",
    name: "Luxury Car",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=60",
    name: "SUV",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=60",
    name: "Modern Car",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=60",
    name: "Electric Car",
  },
];
const ImageChanger = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleForward = () => {
    setCurrentIndex((prev) => (prev == Data.length - 1 ? 0 : prev + 1));
  };

  const handleBackward = () => {
    setCurrentIndex((prev) => (prev === 0 ? Data.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === Data.length - 1 ? 0 : prev + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, []);
  return (
    <div className="w-full">
      <div className="w-[620px] h-[420px] rounded-md overflow-hidden bg-slate-600">
        <img
          src={Data[currentIndex].image}
          alt={Data[currentIndex].name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mt-5 flex text-gray-700 justify-around cursor-pointer">
        <ChevronLeft
          onClick={handleBackward}
          size={40}
          className="hover:text-black"
        />
        <div className="flex items-center gap-3">
          {Data.map((t, index) => (
            <span
              key={t.id}
              onClick={()=>setCurrentIndex(index)}
              className={`h-5 w-5 inline-block rounded-full cursor-pointer ${currentIndex == index ? "bg-black" : "bg-gray-700"}`}
            ></span>
          ))}
        </div>
        <ChevronRight
          onClick={handleForward}
          size={40}
          className="hover:text-black"
        />
      </div>
    </div>
  );
};

export default ImageChanger;
