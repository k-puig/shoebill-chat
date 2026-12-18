 import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel";

export function MessageAttachments({ attachments }: { attachments: string[] }) {
  const slides = attachments.map((attachment, index) => (
    <CarouselItem key={`${attachment}-${index}`}>
      {/\.(mp4|webm|ogv)(?:[?#]|$)/i.test(attachment) ? (
        <video
          src={attachment}
          controls
          className="h-64 w-64 rounded-md object-contain"
        />
      ) : /\.(jpe?g|png|gif|webp|avif|svg)(?:[?#]|$)/i.test(attachment) ? (
        <img
          src={attachment}
          alt="Message attachment"
          className="h-64 w-64 rounded-md object-contain"
        />
      ) : (
        "error"
      )}
    </CarouselItem>
  ));

  return (
    <Carousel className="group relative bg-transparent">
      <CarouselContent>{slides}</CarouselContent>
      <CarouselPrevious className="left-2 size-7 border-0 bg-black/50 text-white hover:bg-black/70 hover:text-white" />
      <CarouselNext className="right-2 size-7 border-0 bg-black/50 text-white hover:bg-black/70 hover:text-white" />
    </Carousel>
  );
}
