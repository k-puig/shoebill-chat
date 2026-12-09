import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./carousel";

export function MessageAttachments({ attachments }: { attachments: string[] }) {
  return (
    <Carousel>
      <CarouselContent>
        {attachments.map((attachment) => (
          <CarouselItem key={attachment}>
            {attachment.startsWith("vid") ? (
              <video src={attachment} controls />
            ) : attachment.startsWith("img") ? (
              <img src={attachment} alt="Message attachment" />
            ) : (
              "error"
            )}
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
