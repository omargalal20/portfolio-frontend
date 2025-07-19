import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface ProjectImageCarouselProps {
  images: string[];
  projectTitle: string;
}

export const ProjectImageCarousel = ({ images, projectTitle }: ProjectImageCarouselProps) => {
  if (!images || images.length === 0) return null;

  return (
    <div className="mb-4">
      <Carousel className="w-full">
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              <div className="aspect-video w-full overflow-hidden rounded-lg border">
                <img
                  src={image}
                  alt={`${projectTitle} demo ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </>
        )}
      </Carousel>
    </div>
  );
};