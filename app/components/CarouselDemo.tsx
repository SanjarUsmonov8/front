import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

// JSON ma'lumotlar
const imagesData = [
  {
    id: 1,
    url: "https://avatars.mds.yandex.net/get-vertis-journal/4080458/1.jpg_1761207373851/orig",
  },
  {
    id: 2,
    url: "https://i.ytimg.com/vi/mbRrGOh44Ng/maxresdefault.jpg",
  },
  {
    id: 3,
    url: "https://i.ytimg.com/vi/F4UDAOx3nkI/maxresdefault.jpg",
  },
]

export function CarouselDemo() {
  return (
    <div className="flex justify-start p-4">
      <Carousel className=" w-136">
        <CarouselContent>
          {imagesData.map((item) => (
            <CarouselItem key={item.id}>
              <div className="p-1">
                <Card className="overflow-hidden">
                  <CardContent className="flex aspect-video items-center justify-center p-0">
                    <img
                      src={item.url}
                      alt={`Rasm ${item.id}`}
                      className="h-full w-full object-cover"
                    />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}