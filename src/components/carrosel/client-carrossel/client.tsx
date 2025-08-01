"use client"
import { useState, useEffect, ReactNode } from "react"
import { type CarouselApi } from "@/components/ui/carousel"
import React from "react";

interface CarouselIndicatorsProps {
  totalSlides: number;
  children: React.ReactElement<{ setApi: (api: CarouselApi) => void }>;
}

export function CarouselIndicators({ totalSlides, children }: CarouselIndicatorsProps) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const [count, setCount] = useState(totalSlides)

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    const handleSelect = () => {
      setCurrent(api.selectedScrollSnap() + 1)
    }

    api.on("select", handleSelect)
    
    return () => {
      api.off("select", handleSelect)
    }
  }, [api])

  const carouselWithApi = React.cloneElement(children, {
    setApi: setApi
  })

  return (
    <div>
      {carouselWithApi}

      <div className="flex justify-center mt-6 gap-1">
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className={`h-1 w-12 rounded-full transition-all duration-500 ${
              index + 1 === current ? "bg-yellow-300" : "bg-gray-300 opacity-50"
            }`}
          />
        ))}
      </div>
    </div>
  )
}